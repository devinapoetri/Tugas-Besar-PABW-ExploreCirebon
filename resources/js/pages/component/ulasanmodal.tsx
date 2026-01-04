import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import InputError from "@/components/input-error";

interface UlasanModalProps {
  open: boolean;
  onClose: () => void;
  destinasiId: number;
}

export default function UlasanModal({ open, onClose, destinasiId }: UlasanModalProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-xl md:w-[500px] mx-auto p-5 rounded-xl bg-[#1B2052] border-none text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold mb-4">Tambahkan Ulasan</DialogTitle>
        </DialogHeader>

        <Form method="post" action="/ulasan" encType="multipart/form-data" onSuccess={() => onClose()}>
          {({ processing, errors }) => (
            <div className="space-y-4">
              <div className="flex gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    onClick={() => setRating(i)}
                    className={`w-7 h-7 cursor-pointer transition ${i <= rating ? "text-[#FFD700] fill-[#FFD700]" : "text-white/30"
                      }`}
                  />
                ))}
              </div>
              <InputError message={errors.rating} />
              <textarea
                name="komentar"
                rows={4}
                placeholder="Ceritakan pengalaman kamu..."
                className="w-full rounded-xl border border-white/20 p-3 bg-transparent placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#4e86ff]"
              />
              <InputError message={errors.komentar} />

              <input type="hidden" name="rating" value={rating} />
              <input type="hidden" name="destinasi_id" value={destinasiId} />

              <Button
                type="submit"
                disabled={processing || rating === 0}
                className="w-full bg-[#4e86ff] hover:bg-[#0f3e74] rounded-xl text-white font-bold"
              >
                {processing && <Spinner />} Kirim
              </Button>
            </div>
          )}
        </Form>
      </DialogContent>
    </Dialog>
  );
}
