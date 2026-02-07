import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="flex items-center">
              <span className="text-2xl" aria-hidden="true">
                {"📈"}
              </span>
              <span className="ml-1 self-center text-2xl font-semibold whitespace-nowrap text-foreground">
                PredictHub
              </span>
            </Link>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              PredictHub is a sophisticated stock price prediction platform.
              <br />
              The application leverages neural networks to forecast stock prices.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h2 className="mb-6 text-sm font-semibold uppercase text-foreground">
                Follow us
              </h2>
              <ul className="text-sm font-medium text-muted-foreground">
                <li className="mb-4">
                  <a
                    href="https://github.com/deepraj21"
                    className="hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Github
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:deepraj21.bera@gmail.com"
                    className="hover:underline"
                  >
                    Mail
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold uppercase text-foreground">
                Legal
              </h2>
              <ul className="text-sm font-medium text-muted-foreground">
                <li className="mb-4">
                  <Link href="/privacypolicy" className="hover:underline">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-and-conditions"
                    className="hover:underline"
                  >
                    {"Terms & Conditions"}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <hr className="my-6 border-border sm:mx-auto lg:my-8" />
        <div className="flex items-center justify-center">
          <span className="text-sm text-muted-foreground">
            {"© 2024 "}
            <Link href="/" className="hover:underline">
              PredictHub
            </Link>
            {". All Rights Reserved."}
          </span>
        </div>
      </div>
    </footer>
  )
}
