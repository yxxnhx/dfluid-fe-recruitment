import { useRef, type PointerEvent } from "react";

const DRAG_THRESHOLD = 5; // 이보다 적게 움직이면 클릭으로 본다(px)

/**
 * 마우스로 끌어서 가로 스크롤.
 * 터치와 트랙패드는 브라우저 기본 스크롤을 쓰고, 가로 스크롤 수단이 없는 마우스만 직접 처리한다.
 */
export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const drag = useRef({
    active: false,
    moved: false,
    startX: 0,
    startScroll: 0,
  });

  const onPointerDown = (event: PointerEvent<T>) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || !ref.current)
      return;
    drag.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startScroll: ref.current.scrollLeft,
    };
  };

  const onPointerMove = (event: PointerEvent<T>) => {
    const element = ref.current;
    const state = drag.current;
    if (!state.active || !element) return;

    // 포인터를 캡처하기 전에 목록 밖에서 버튼을 떼면 pointerup을 받지 못한다.
    // 버튼이 눌려 있지 않으면 끌기를 끝내, 다시 들어왔을 때 목록이 따라 움직이지 않게 한다.
    if ((event.buttons & 1) === 0) {
      state.active = false;
      return;
    }

    const distance = event.clientX - state.startX;
    if (!state.moved && Math.abs(distance) < DRAG_THRESHOLD) return;

    if (!state.moved) {
      state.moved = true;
      element.setPointerCapture(event.pointerId);
      element.dataset.dragging = "true"; // 끄는 동안 스냅을 꺼서 손을 따라 부드럽게 움직이게 함
    }
    element.scrollLeft = state.startScroll - distance;
  };

  const onPointerUp = (event: PointerEvent<T>) => {
    const element = ref.current;
    if (element?.hasPointerCapture(event.pointerId))
      element.releasePointerCapture(event.pointerId);
    if (element) delete element.dataset.dragging;
    drag.current.active = false;
  };

  return {
    ref,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: onPointerUp,
  };
}
