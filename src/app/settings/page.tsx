export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="ml-64 mt-16 p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground mb-8">
            Configure your dashboard preferences
          </p>

          <div className="flex items-center justify-center h-96 border border-dashed border-border rounded-lg">
            <div className="text-center">
              <p className="text-muted-foreground mb-4">Settings Coming Soon</p>
              <p className="text-sm text-muted-foreground">
                Currency rates, departure date, theme customization
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
