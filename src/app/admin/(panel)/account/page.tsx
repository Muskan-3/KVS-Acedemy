import { AdminHeading, cardClasses } from "@/components/admin/parts";
import { PasswordForm } from "@/components/admin/PasswordForm";
import { requireAdmin } from "@/lib/admin/auth";

export const metadata = { title: "Password" };

export default async function AccountPage() {
  const admin = await requireAdmin();
  return (
    <>
      <AdminHeading title="Change password" />
      <div className={cardClasses}>
        <p className="mb-5 text-body">Signed in as {admin.email}.</p>
        <PasswordForm />
      </div>
    </>
  );
}
