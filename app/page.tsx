"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { InicioSection } from "@/components/sections/inicio"
import { LayoutsSection } from "@/components/sections/layouts-section"
import { ProdutosSection } from "@/components/sections/produtos-section"
import { StorageProvider } from "@/components/providers/storage-provider"

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("inicio")

  const renderSection = () => {
    switch (activeSection) {
      case "inicio":
        return <InicioSection />
      case "produtos":
        return <ProdutosSection />
      case "layouts":
        return <LayoutsSection />
      case "configuracoes":
        return <div className="p-8">Seção Configurações (em desenvolvimento)</div>
      default:
        return <InicioSection />
    }
  }

  return (
    <StorageProvider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        <main className="flex-1 overflow-auto">{renderSection()}</main>
      </div>
    </StorageProvider>
  )
}
