import { useEffect, useRef } from 'react';

interface UseModalScrollCloseOptions {
  isOpen: boolean;
  onClose: () => void;
  threshold?: number; // Distance de scroll en pixels pour déclencher la fermeture
  enabled?: boolean; // Activer/désactiver la fonctionnalité
}

export function useModalScrollClose({
  isOpen,
  onClose,
  threshold = 50,
  enabled = true
}: UseModalScrollCloseOptions) {
  const scrollStartY = useRef<number>(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const currentDeltaY = useRef(0);

  useEffect(() => {
    if (!isOpen || !enabled) return;

    const modal = modalRef.current;
    if (!modal) return;

    let animationFrameId: number;
    let scrollTimeout: NodeJS.Timeout;

    const updateModalTransform = (deltaY: number) => {
      const clampedDeltaY = Math.max(0, Math.min(deltaY, threshold));
      const progress = clampedDeltaY / threshold;
      
      // Animation fluide avec easing
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const translateY = clampedDeltaY * easeOutCubic;
      const opacity = 1 - (progress * 0.2); // Garder plus d'opacité pour plus de fluidité
      const scale = 1 - (progress * 0.03); // Légère réduction d'échelle
      
      modal.style.transform = `translateY(${translateY}px) scale(${scale})`;
      modal.style.opacity = opacity.toString();
      modal.setAttribute('data-dragging', 'true');
    };

    const resetModalTransform = () => {
      modal.setAttribute('data-resetting', 'true');
      modal.removeAttribute('data-dragging');
      modal.style.transform = '';
      modal.style.opacity = '';
      
      // Réactiver les transitions après l'animation
      setTimeout(() => {
        modal.removeAttribute('data-resetting');
      }, 300);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (modal.scrollTop === 0) {
        scrollStartY.current = e.touches[0].clientY;
        isDragging.current = false;
        currentDeltaY.current = 0;
        modal.style.transition = 'none';
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (modal.scrollTop === 0) {
        const currentY = e.touches[0].clientY;
        const deltaY = currentY - scrollStartY.current;

        if (deltaY > 0) {
          e.preventDefault();
          isDragging.current = true;
          currentDeltaY.current = deltaY;
          
          // Animation fluide en temps réel
          if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
          }
          animationFrameId = requestAnimationFrame(() => {
            updateModalTransform(deltaY);
          });
        }
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isDragging.current) {
        const currentY = e.changedTouches[0].clientY;
        const deltaY = currentY - scrollStartY.current;

        if (deltaY > threshold * 0.6) {
          // Fermer la modale avec animation fluide
          modal.setAttribute('data-closing', 'true');
          modal.removeAttribute('data-dragging');
          modal.style.transform = 'translateY(100vh) scale(0.95)';
          modal.style.opacity = '0';
          
          setTimeout(() => {
            onClose();
          }, 400);
        } else {
          // Remettre la modale en place avec animation fluide
          resetModalTransform();
        }
      }

      isDragging.current = false;
      currentDeltaY.current = 0;
      
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (modal.scrollTop === 0 && e.deltaY > 0) {
        e.preventDefault();
        
        currentDeltaY.current += e.deltaY * 0.5; // Réduire la sensibilité
        
        if (currentDeltaY.current > threshold * 0.8) {
          // Fermer la modale avec animation fluide
          modal.setAttribute('data-closing', 'true');
          modal.removeAttribute('data-dragging');
          modal.style.transform = 'translateY(100vh) scale(0.95)';
          modal.style.opacity = '0';
          
          setTimeout(() => {
            onClose();
          }, 400);
        } else {
          // Animation fluide pendant le scroll
          updateModalTransform(currentDeltaY.current);
          
          // Reset progressif
          clearTimeout(scrollTimeout);
          scrollTimeout = setTimeout(() => {
            if (currentDeltaY.current > 0) {
              currentDeltaY.current = Math.max(0, currentDeltaY.current - 5);
              updateModalTransform(currentDeltaY.current);
            }
          }, 50);
        }
      }
    };

    // Ajouter les event listeners
    modal.addEventListener('touchstart', handleTouchStart, { passive: true });
    modal.addEventListener('touchmove', handleTouchMove, { passive: false });
    modal.addEventListener('touchend', handleTouchEnd, { passive: true });
    modal.addEventListener('wheel', handleWheel, { passive: false });

    // Nettoyer les event listeners
    return () => {
      modal.removeEventListener('touchstart', handleTouchStart);
      modal.removeEventListener('touchmove', handleTouchMove);
      modal.removeEventListener('touchend', handleTouchEnd);
      modal.removeEventListener('wheel', handleWheel);
      
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      clearTimeout(scrollTimeout);
      
      // Remettre les styles par défaut
      modal.style.transform = '';
      modal.style.opacity = '';
      modal.removeAttribute('data-dragging');
      modal.removeAttribute('data-resetting');
      modal.removeAttribute('data-closing');
    };
  }, [isOpen, enabled, onClose, threshold]);

  return modalRef;
} 