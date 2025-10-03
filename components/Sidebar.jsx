'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { 
  LayoutDashboard,
  Users,
  ClipboardList,
  GraduationCap,
  BarChart3,
  Settings,
  ChevronLeft,
  UserCircle2,
  ChevronsLeft
} from 'lucide-react'

export default function Sidebar({ isCollapsed, onToggle }) {
  const pathname = usePathname()
  
  const menuItems = [
    {
      name: 'Dashboard',
      href: '/admin/dashboard',
      icon: <LayoutDashboard className="w-5 h-5" />
    },
    {
      name: 'Students',
      href: '/admin/students',
      icon: <Users className="w-5 h-5" />
    },
    {
      name: 'Registrations',
      href: '/admin/registrations',
      icon: <ClipboardList className="w-5 h-5" />
    },
    {
      name: 'Exams',
      href: '/admin/exams',
      icon: <GraduationCap className="w-5 h-5" />
    },
    {
      name: 'Reports',
      href: '/admin/reports',
      icon: <BarChart3 className="w-5 h-5" />
    },
    {
      name: 'Settings',
      href: '/admin/settings',
      icon: <Settings className="w-5 h-5" />
    }
  ]

  return (
    <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'} flex flex-col fixed left-0 top-0 h-screen z-10`}>
      {/* HEADER */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between relative">
          {!isCollapsed && (
            <div className="flex items-center py- space-x-3">
              
              <div className="flex items-center justify-center mx-auto">
                      <Image
                        src="/edcLogo.svg"
                        alt="EDC Logo"
                        width={50}
                        height={50}
                        className="mr-4"
                      />
                      <div className="flex flex-col">
                        <h1 className="text-xl font-bold text-[#182700]">EDCABIA</h1>
                        <p className="text-xs text-[#7AC52D]">EXAMS PORTAL</p>
                      </div>
                    </div>
            </div>
          )}
          <button
            onClick={onToggle}
            className="hover:bg-gray-100 transition-colors absolute rounded-full p-2 -right-4 top-1/2 transform -translate-y-1/2"
          >
            <ChevronsLeft 
              className={`w-5 h-5 text-gray-600 transition-transform ${isCollapsed ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* NAVIGATION MENU */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-3 py-2.5 -mx-1 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-primary-50 text-[#7AC52D] border-r-2 border-primary-500' 
                  : 'text-gray-400 hover:bg-gray-50'
              }`}
            >
              <div className={`${isActive ? 'text-primary-600' : 'text-gray-500'}`}>
                {item.icon}
              </div>
              {!isCollapsed && (
                <span className="font-medium text-sm">{item.name}</span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* USER PROFILE SECTION */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <UserCircle2 className="w-5 h-5 text-gray-600" />
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">Admin User</p>
              <p className="text-xs text-gray-600 truncate">Efemini Primary School</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}