import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { INSTAGRAM_URL, type Design } from "@/data/designs";

/** The real sample invite, running inside a phone. Fills the screen on small devices. */
export default function InvitePreview({ design, onClose }: { design: Design | null; onClose: () => void }) {
  return (
    <Dialog.Root open={!!design} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="preview-shade" />
        {design && (
          <Dialog.Content className="preview" style={{ "--tint": design.tint } as React.CSSProperties}>
            <div className="preview-phone">
              <img src={design.still} alt="" />
              <iframe src={design.url} title={`${design.name} sample invite`} allow="autoplay" />
            </div>
            <div className="preview-text">
              <Dialog.Title>{design.name}</Dialog.Title>
              <Dialog.Description>{design.line} This is a working invite, so tap it, scroll it and turn the sound on.</Dialog.Description>
              <div className="preview-actions">
                <a className="btn" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Ask for this design</a>
                <a className="btn btn-line" href={design.url} target="_blank" rel="noopener noreferrer">Open full screen</a>
              </div>
            </div>
            <Dialog.Close className="preview-close" aria-label="Close preview"><X size={20} /></Dialog.Close>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
}
