import { EMAIL_PROVIDER_ID, signIn } from "@/lib/auth";
import { getCampaignTemplate } from "@/lib/templates/campaign-templates";
import { DemoNotice } from "@/components/demo-notice";
import { isPublicDemoHost } from "@/lib/env";

const GITHUB_URL = "https://github.com/diwenne/openreply";
const SETUP_DOCS_URL = `${GITHUB_URL}/blob/main/docs/setup.md`;

export const metadata = {
  title: "Login",
  description: "Sign in to manage Instagram comment-to-DM campaigns.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    checkEmail?: string;
    callbackUrl?: string;
    template?: string;
  }>;
}) {
  if (await isPublicDemoHost()) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-6">
        <div className="w-full max-w-md text-center">
          <div className="rounded border border-zinc-800 bg-zinc-900 p-8 shadow-black/40">
            <h2 className="text-lg font-semibold text-zinc-100">
              Sign-in is off on this demo
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              This is the public demo — it doesn&rsquo;t create real accounts
              or send DMs. To use this for real, clone it and run your own
              instance with your own Meta app and domain.
            </p>
            <a
              href={SETUP_DOCS_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded bg-orange-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
            >
              Clone it yourself <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  const params = await searchParams;
  const checkEmail = params.checkEmail === "1";
  const selectedTemplate = getCampaignTemplate(params.template);
  const templateCallbackUrl = selectedTemplate
    ? `/campaigns/new?template=${selectedTemplate.slug}`
    : null;
  const callbackUrl = params.callbackUrl ?? templateCallbackUrl ?? "/dashboard";

  async function sendMagicLink(formData: FormData) {
    "use server";
    await signIn(EMAIL_PROVIDER_ID, {
      email: String(formData.get("email") ?? ""),
      redirectTo: callbackUrl,
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-6">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-sm leading-relaxed text-zinc-500">
            Admin login
          </p>
        </div>

        <DemoNotice variant="panel" />

        <div className="rounded border border-zinc-800 bg-zinc-900 p-8 shadow-black/40">
          {selectedTemplate && !checkEmail && (
            <div className="mb-5 border border-orange-500/20 bg-orange-500/10 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-orange-400">
                Template selected
              </p>
              <p className="mt-2 text-sm font-semibold text-zinc-100">
                {selectedTemplate.title}
              </p>
            </div>
          )}

          {checkEmail ? (
            <div className="py-4 text-center">
              <h2 className="mb-2 text-lg font-semibold text-zinc-100">
                Check your email
              </h2>
              <p className="text-sm text-zinc-500">
                We sent you a secure sign-in link. Open it on this device to
                continue.
              </p>
            </div>
          ) : (
            <form action={sendMagicLink} className="space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-zinc-100"
                >
                  Work email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="w-full rounded border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-orange-500/40 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded bg-orange-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
              >
                Email me a magic link
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
