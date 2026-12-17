import { useEffect, useState } from "react";

function isCatamaranReady() {
  return (
    document.fonts.check("400 16px Catamaran") &&
    document.fonts.check("700 16px Catamaran")
  );
}

export default function useFontsReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function waitForFonts() {
      // document.fonts.status can be "loaded" before the Google Fonts CSS
      // registers Catamaran, so we poll until the family is actually usable.
      const deadline = performance.now() + 3000;

      while (!cancelled && performance.now() < deadline) {
        try {
          await Promise.all([
            document.fonts.load("400 16px Catamaran"),
            document.fonts.load("700 16px Catamaran"),
          ]);
        } catch {
          // Keep polling until timeout.
        }

        if (isCatamaranReady()) {
          if (!cancelled) setReady(true);
          return;
        }

        await new Promise((resolve) => window.setTimeout(resolve, 50));
      }

      if (!cancelled) setReady(true);
    }

    void waitForFonts();

    return () => {
      cancelled = true;
    };
  }, []);

  return ready;
}
