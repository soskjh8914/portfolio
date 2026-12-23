import { useRef } from 'react'

type Props = { src: string; alt: string; width?: number; height?: number }

export default function ZoomableImage({ src, alt, width, height }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  return <>
    <button ref={trigger} type="button" className="image-zoom-trigger" aria-label={alt + ' 확대'} onClick={() => dialog.current?.showModal()}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy"/>
      <span className="image-zoom-hint" aria-hidden="true">확대 ↗</span>
    </button>
    <dialog ref={dialog} className="image-dialog" aria-label={alt + ' 확대 화면'} onClose={() => trigger.current?.focus({ preventScroll: true })} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div className="image-dialog-content">
        <header><strong>{alt}</strong><button type="button" className="detail-link" autoFocus onClick={() => dialog.current?.close()} aria-label="이미지 확대 닫기">닫기 ×</button></header>
        <img src={src} alt={alt} loading="lazy"/>
      </div>
    </dialog>
  </>
}