"use client"

import * as React from "react"
import { IconUsers, IconBuilding, IconPlant, IconHeart, IconBook, IconPalette, IconShoppingBag } from "@tabler/icons-react"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

const profilDesaItems = [
  {
    title: "Sejarah",
    href: "#sejarah",
    description: "Sejarah dan latar belakang Desa Wonokitri",
  },
  {
    title: "Organisasi",
    href: "#organisasi",
    description: "Struktur organisasi pemerintahan desa",
  },
]

const potensiDesaItems = [
  {
    title: "Pendidikan",
    href: "#pendidikan",
    description: "Fasilitas dan program pendidikan di desa",
  },
  {
    title: "Kebudayaan dan Kesenian",
    href: "#kebudayaan",
    description: "Warisan budaya dan seni tradisional",
  },
  {
    title: "UMKM",
    href: "#umkm",
    description: "Usaha Mikro Kecil dan Menengah",
  },
]

const perangkatDesaItems = [
  {
    title: "PKK",
    href: "#pkk",
    description: "Pemberdayaan Kesejahteraan Keluarga",
  },
  {
    title: "Posyandu",
    href: "#posyandu",
    description: "Pos Pelayanan Terpadu",
  },
]

export default function Menu() {
  return (
    <NavigationMenu viewport={false} className="hidden lg:flex">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="bg-transparent text-primary-foreground hover:bg-primary-foreground data-[active]:bg-primary-foreground data-[state=open]:bg-primary-foreground">
            <IconBuilding className="w-4 h-4 mr-2" />
            Profil Desa
          </NavigationMenuTrigger>
          <NavigationMenuContent className="bg-card text-card-foreground border-border shadow-lg">
            <ul className="p-2 min-w-[300px] w-max max-w-[500px]">
              {profilDesaItems.map((item) => (
                <ListItem key={item.title} href={item.href} title={item.title} icon={item.title === "Sejarah" ? IconBook : IconUsers}>
                  {item.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="bg-transparent text-primary-foreground hover:bg-primary-foreground data-[active]:bg-primary-foreground data-[state=open]:bg-primary-foreground">
            <IconPlant className="w-4 h-4 mr-2" />
            Potensi Desa
          </NavigationMenuTrigger>
          <NavigationMenuContent className="bg-card text-card-foreground border-border shadow-lg">
            <ul className="gap-2 p-2 min-w-[300px] w-max max-w-[600px]">
              {potensiDesaItems.map((item) => (
                <ListItem
                  key={item.title}
                  title={item.title}
                  href={item.href}
                  icon={item.title === "Pendidikan" ? IconBook : item.title === "Kebudayaan dan Kesenian" ? IconPalette : IconShoppingBag}
                >
                  {item.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="bg-transparent text-primary-foreground hover:bg-primary-foreground data-[active]:bg-primary-foreground data-[state=open]:bg-primary-foreground">
            <IconUsers className="w-4 h-4 mr-2" />
            Perangkat Desa
          </NavigationMenuTrigger>
          <NavigationMenuContent className="bg-card text-card-foreground border-border shadow-lg">
            <ul className="gap-2 p-2 min-w-[300px] w-max max-w-[500px]">
              {perangkatDesaItems.map((item) => (
                <ListItem
                  key={item.title}
                  title={item.title}
                  href={item.href}
                  icon={item.title === "PKK" ? IconUsers : IconHeart}
                >
                  {item.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function ListItem({
  title,
  children,
  href,
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string; icon: React.ComponentType<{ className?: string }> }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <a 
          href={href}
          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
        >
          <div className="flex items-center gap-2 text-sm leading-none font-medium text-card-foreground">
            <Icon className="w-4 h-4" />
            {title}
          </div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
}

