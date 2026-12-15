export function SetupNotice() {
  return <section className="message-state">
    <h1>A little setup, then you’re ready.</h1>
    <p>This StudySprint installation is waiting for its database connection.</p>
    <p>Project owner: add <code>SUPABASE_URL</code> and <code>SUPABASE_SECRET_KEY</code> to the server environment, apply the database migrations, then restart or redeploy.</p>
    <p>Keep the server secret private. The setup guide is in the project’s repository.</p>
  </section>;
}
