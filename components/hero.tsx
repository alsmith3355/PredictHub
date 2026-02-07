import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-32 sm:py-48 lg:py-56">
      <div className="hidden sm:mb-8 sm:flex sm:justify-center">
        <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-muted-foreground ring-1 ring-border hover:ring-foreground/20">
          {"PredictHub: Your gateway to smarter market insights and foresight. "}
          <Link
            href="#features"
            className="font-semibold text-indigo-600 dark:text-indigo-400"
          >
            <span aria-hidden="true" className="absolute inset-0" />
            {"Read more "}
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
      <div className="text-center">
        <h1 className="text-balance text-5xl font-semibold tracking-tight text-foreground sm:text-7xl">
          Predicting market trends with accuracy
        </h1>
        <p className="mt-8 text-pretty text-lg font-medium text-muted-foreground sm:text-xl leading-8">
          Predict tomorrow{"'"}s market, today.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild>
            <Link href="/signup">Get started</Link>
          </Button>
          <Link
            href="#features"
            className="text-sm font-semibold leading-6 text-foreground"
          >
            {"Learn more "}
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
