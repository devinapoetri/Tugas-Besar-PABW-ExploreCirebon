import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface DetailModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  content: React.ReactNode;
}

export default function DetailModal({ open, onClose, title, content }: DetailModalProps) {
  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-xl md:w-[600px] mx-auto p-6 rounded-2xl bg-[#1B2052] border-none text-white shadow-lg shadow-black/40">
        <DialogHeader>
          <DialogTitle className="text-2xl font-extrabold mb-4 text-white">{title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 text-white text-sm max-h-[450px] overflow-y-auto scrollbar-thin scrollbar-thumb-[#4e86ff]/50 scrollbar-track-transparent">
          {content}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#4e86ff] hover:bg-[#0f3e74] font-bold transition-colors duration-200"
          >
            Tutup
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
