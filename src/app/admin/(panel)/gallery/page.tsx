import Image from "next/image";
import { ActionButton } from "@/components/admin/ActionButton";
import { GalleryUploadForm } from "@/components/admin/GalleryUploadForm";
import { AdminPage } from "@/components/admin/AdminPage";
import { cardClasses, Empty } from "@/components/admin/parts";
import { deleteGalleryPhoto } from "@/lib/admin/actions";
import { listGalleryPhotos } from "@/lib/admin/data";

export const metadata = { title: "Gallery" };

export default function AdminGalleryPage() {
  return (
    <AdminPage title="Gallery">
      <Photos />
    </AdminPage>
  );
}

async function Photos() {
  const photos = await listGalleryPhotos();
  return (
    <>
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <section className={cardClasses}>
          <h2 className="mb-5 font-display text-xl font-semibold text-heading">Add a photo</h2>
          <GalleryUploadForm />
        </section>
        <section>
          <h2 className="mb-4 font-display text-xl font-semibold text-heading">Uploaded photos</h2>
          {photos.length === 0 ? (
            <Empty>No photos uploaded yet.</Empty>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {photos.map((p) => (
                <li key={p.id} className={cardClasses}>
                  <Image src={p.url} alt={p.alt} width={p.width} height={p.height} sizes="260px" className="aspect-square w-full rounded-lg bg-sand-100 object-contain" />
                  <p className="my-3 text-sm text-body [overflow-wrap:anywhere]">{p.alt}</p>
                  <ActionButton
                    action={deleteGalleryPhoto}
                    fields={{ id: p.id }}
                    label="Delete"
                    about={p.alt}
                    tone="danger"
                    confirm="Delete this photo from the website for good?"
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
