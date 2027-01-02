import { AdminPage } from "@/components/admin/AdminPage";
import { AdminChats } from "@/components/chat/AdminChats";
import { Notice } from "@/components/ui/Notice";
import { requireAdmin } from "@/lib/admin/auth";
import { chatEnv } from "@/lib/supabase/chat";

export const metadata = { title: "Chats" };

export default function ChatsPage() {
  return (
    <AdminPage title="Chats">
      <Chats />
    </AdminPage>
  );
}

async function Chats() {
  const admin = await requireAdmin();
  const env = chatEnv();
  if (!env) {
    return (
      <Notice tone="warning" title="Chat isn't set up yet">
        <p>Add SUPABASE_PUBLISHABLE_KEY and SITE_URL to the website&apos;s settings. The steps are in the README.</p>
      </Notice>
    );
  }
  return <AdminChats config={{ url: env.url, key: env.key, tokenPath: "/admin/chats/token", userId: admin.id }} />;
}
