import { AdminPage } from "@/components/admin/AdminPage";
import { cardClasses } from "@/components/admin/parts";
import { PasswordForm } from "@/components/admin/PasswordForm";
import { requireAdmin } from "@/lib/admin/auth";

export const metadata = { title: "Password" };

export default function AccountPage() {
  return (
    <AdminPage title="Change password">
      <Account />
    </AdminPage>
  );
}

async function Account() {
  const admin = await requireAdmin();
  return (
    <>
      <div className={cardClasses}>
        <p className="mb-5 text-body">Signed in as {admin.email}.</p>
        <PasswordForm />
      </div>
    </>
  );
}
