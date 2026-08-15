import { useState } from "react";

export default function useAnimationUnmount(onClose: () => void) {
  const [isClosing, setIsClosing] = useState(false);

  const onClosing = () => setIsClosing(true);

  function handleAnimationEnd() {
    if (isClosing) onClose();
  }

  return {
    isClosing,
    onClosing,
    handleAnimationEnd,
  };
}
