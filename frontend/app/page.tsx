'use client'

import { useState, useRef, useEffect } from 'react'
import ChatInterface from '@/components/ChatInterface'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              GPortal Assistant
            </h1>
            <p className="text-gray-600">
              Ask me anything about GPortal - your no/low-code platform for building management software
            </p>
          </div>
          <ChatInterface />
        </div>
      </div>
    </main>
  )
}

