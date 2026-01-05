"use client"

import { Plus } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function Help() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-center text-cyan-400 mb-12">Frequently Asked Questions</h1>

      <Accordion type="single" collapsible className="space-y-4">
        <AccordionItem value="item-1" className="bg-[#1a1a1a] rounded-lg border-none">
          <AccordionTrigger className="px-6 py-4 hover:no-underline">
            <span>What is Solana, and why should I launch my token on it?</span>
            <Plus className="h-5 w-5 shrink-0" />
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-4 text-gray-400">Content goes here...</AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-2" className="bg-[#1a1a1a] rounded-lg border-none">
          <AccordionTrigger className="px-6 py-4 hover:no-underline">
            <span>How can I create a token on the Solana blockchain?</span>
            <Plus className="h-5 w-5 shrink-0" />
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-4 text-gray-400">Content goes here...</AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-3" className="bg-[#1a1a1a] rounded-lg border-none">
          <AccordionTrigger className="px-6 py-4 hover:no-underline">
            <span>What are the steps to deploy my own token on Solana?</span>
            <Plus className="h-5 w-5 shrink-0" />
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-4 text-gray-400">Content goes here...</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

