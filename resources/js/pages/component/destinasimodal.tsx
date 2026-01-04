import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useEffect } from "react";
import FileUpload from "./uploadFile";
import InputError from "@/components/input-error";

export default function DestinasiModal({ open, onClose, initialData }: any) {
    const [file, setFile] = useState<File | null>(null);

    const [nama, setNama] = useState('');
    const [kategori, setKategori] = useState('');
    const [lokasi, setLokasi] = useState('');
    const [latitude, setLatitude] = useState('');
    const [longitude, setLongitude] = useState('');
    const [kontak, setKontak] = useState('');
    const [harga, setHarga] = useState('');
    const [jamOprasional, setJamOprasional] = useState('');
    const [deskripsi, setDeskripsi] = useState('');

    useEffect(() => {
        if (initialData) {
            setNama(initialData.nama || '');
            setKategori(initialData.kategori || '');
            setLokasi(initialData.lokasi || '');
            setLatitude(initialData.latitude || '');
            setLongitude(initialData.longitude || '');
            setKontak(initialData.kontak || '');
            setHarga(initialData.harga || '');
            setJamOprasional(initialData.jamOprasional || '');
            setDeskripsi(initialData.deskripsi || '');
        }
    }, [initialData]);

    if (!open) return null;

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="md:w-[500px] overflow-x-auto p-10 md:h-[650px] mx-auto  rounded-xl bg-[#1B2052] border-none text-white">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold mb-4">
                        {initialData ? "Edit Destinasi" : "Tambah Destinasi"}
                    </DialogTitle>
                </DialogHeader>

                <Form
                    method={initialData ? "put" : "post"}
                    action={initialData ? `/admin/destinasipage/${initialData.id}` : "/destinasi"}
                    encType="multipart/form-data"
                    onSuccess={() => {
                        onClose();
                        alert("Destinasi berhasil disimpan!");
                    }}
                >
                    {({ processing, errors }) => (
                        <div className="space-y-4">
                            <Input
                                name="nama"
                                placeholder="Nama Destinasi"
                                value={nama}
                                onChange={(e) => setNama(e.target.value)}
                                className="w-full rounded-xl border border-white/20 p-3 bg-transparent placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#4e86ff]"
                            />
                            <InputError message={errors.nama} />

                            <Select name="kategori" value={kategori} onValueChange={(val) => setKategori(val)}>
                                <SelectTrigger className="w-full rounded-xl border border-white/20 p-3 bg-transparent placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#4e86ff]">
                                    <SelectValue placeholder="Pilih kategori" />
                                </SelectTrigger>
                                <SelectContent className="bg-[#1B2052] border-none rounded-xl text-white">
                                    <SelectItem value="Budaya">Budaya</SelectItem>
                                    <SelectItem value="Religi">Religi</SelectItem>
                                    <SelectItem value="Kuliner">Kuliner</SelectItem>
                                </SelectContent>
                            </Select>
                            <InputError message={errors.kategori} />

                            <Input
                                name="lokasi"
                                placeholder="Lokasi"
                                value={lokasi}
                                onChange={(e) => setLokasi(e.target.value)}
                                className="w-full rounded-xl border border-white/20 p-3 bg-transparent placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#4e86ff]"
                            />
                            <InputError message={errors.lokasi} />

                            <Input
                                name="latitude"
                                placeholder="Latitude"
                                value={latitude}
                                onChange={(e) => setLatitude(e.target.value)}
                                className="w-full rounded-xl border border-white/20 p-3 bg-transparent placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#4e86ff]"
                            />
                            <InputError message={errors.latitude} />

                            <Input
                                name="longitude"
                                placeholder="Longitude"
                                value={longitude}
                                onChange={(e) => setLongitude(e.target.value)}
                                className="w-full rounded-xl border border-white/20 p-3 bg-transparent placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#4e86ff]"
                            />
                            <InputError message={errors.longitude} />

                            <Input
                                type="tel"
                                name="kontak"
                                placeholder="Kontak"
                                value={kontak}
                                onChange={(e) => setKontak(e.target.value)}
                                className="w-full rounded-xl border border-white/20 p-3 bg-transparent placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#4e86ff]"
                            />
                            <InputError message={errors.kontak} />

                            <Input
                                name="harga"
                                placeholder="Harga"
                                value={harga}
                                onChange={(e) => setHarga(e.target.value)}
                                className="w-full rounded-xl border border-white/20 p-3 bg-transparent placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#4e86ff]"
                            />
                            <InputError message={errors.harga} />

                            <Input
                                name="jamOprasional"
                                placeholder="Jam Operasional"
                                value={jamOprasional}
                                onChange={(e) => setJamOprasional(e.target.value)}
                                className="w-full rounded-xl border border-white/20 p-3 bg-transparent placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#4e86ff]"
                            />
                            <InputError message={errors.jamOprasional} />

                            <textarea
                                name="deskripsi"
                                placeholder="Deskripsi"
                                value={deskripsi}
                                onChange={(e) => setDeskripsi(e.target.value)}
                                className="w-full rounded-xl border border-white/20 p-3 bg-transparent placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#4e86ff]"
                            />
                            <InputError message={errors.deskripsi} />

                            <FileUpload onChange={setFile} />
                            <InputError message={errors.gambar} />

                            <Button
                                type="submit"
                                disabled={processing}
                                className="w-full bg-[#4e86ff] hover:bg-[#0f3e74] rounded-xl text-white font-bold"
                            >
                                {processing && <Spinner />} {initialData ? "Simpan Perubahan" : "Kirim"}
                            </Button>
                        </div>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
