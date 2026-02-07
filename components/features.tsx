"use client"

import { TrendingUp, Heart, BookOpen, MessageSquare } from "lucide-react"
import { BentoGrid, BentoGridItem } from "@/components/bento-grid"

function FeatureImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="flex flex-1 overflow-hidden rounded-xl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
  )
}

const items = [
  {
    title: "Stock Price Prediction",
    description: "Using various ML and DL models to predict stock prices.",
    darkImage:
      "https://i.ibb.co/rm8TZ0H/Screenshot-2024-11-23-113510.png",
    lightImage:
      "https://i.ibb.co/hyM06L1/Screenshot-2024-11-23-182023.png",
    className: "md:col-span-2",
    icon: <TrendingUp className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Learning Material and FAQ",
    description: "Read and learn about the stock market.",
    darkImage:
      "https://i.ibb.co/nfmfqkR/Screenshot-2024-11-25-130529.png",
    lightImage:
      "https://i.ibb.co/qmYG0F1/Screenshot-2024-11-25-130841.png",
    className: "md:col-span-1",
    icon: <BookOpen className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "ChatBot Trained on Stock Data",
    description:
      "Chat with our chatbot to get the latest updates on the stock market.",
    darkImage:
      "https://i.ibb.co/6HwMnJt/Screenshot-2024-11-26-133655.png",
    lightImage:
      "https://i.ibb.co/GCM1MF2/Screenshot-2024-11-26-133732.png",
    className: "md:col-span-1",
    icon: <MessageSquare className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Add Your Favourite Stock",
    description: "Maintain your favourite stock and get daily updates.",
    darkImage:
      "https://i.ibb.co/XzJsdwt/Screenshot-2024-11-24-111016.png",
    lightImage:
      "https://i.ibb.co/yqcBjH2/Screenshot-2024-11-24-111037.png",
    className: "md:col-span-2",
    icon: <Heart className="h-4 w-4 text-muted-foreground" />,
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 px-4 pb-10">
      <BentoGrid className="mx-auto max-w-6xl md:auto-rows-[30rem]">
        {items.map((item, i) => (
          <BentoGridItem
            key={i}
            title={item.title}
            description={item.description}
            header={
              <FeatureImage
                src={item.darkImage}
                alt={item.title}
              />
            }
            className={item.className}
            icon={item.icon}
          />
        ))}
      </BentoGrid>
    </section>
  )
}
