'use client';

import { signOut, useSession } from '@/lib/auth/auth-client';
import { LogOut, Menu, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { NextLink } from '../atoms/NextLink';
import { Heading } from '../atoms/Typography';

export function NavBar() {
  //* states
  const [isOpen, setIsOpen] = useState(false);

  //* hooks
  const { data: session } = useSession();

  //* memos
  const isLoggedIn = useMemo(() => {
    return !!session;
  }, [session]);

  const navLinks = useMemo(() => {
    return [
      { href: '/', label: 'Feed' },
      ...(isLoggedIn
        ? [
            { href: '/dashboard/posts/my-posts', label: 'Meus Posts' },
            { href: '/dashboard/chat', label: 'AI Chat' },
          ]
        : []),
      ...(!isLoggedIn ? [{ href: '/users/new', label: 'Cadastrar' }] : []),
      ...(!isLoggedIn ? [{ href: '/login', label: 'Login' }] : []),
    ];
  }, [isLoggedIn]);

  //* render
  return (
    <nav className="h-16 flex items-center sticky top-0 z-50 bg-transparent">
      <div className="max-w-6xl mx-auto w-full px-4 md:px-6 flex justify-between items-center">
        <NextLink href="/" className="group flex items-center gap-0.5">
          <Heading
            level="h3"
            className="text-lg md:text-xl font-extrabold tracking-tight text-gray-900 border-0 mb-0"
          >
            Junc<span className="text-orange-500">o</span>Soft
          </Heading>
        </NextLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NextLink
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-gray-500 hover:text-orange-500 transition-colors duration-200"
            >
              {link.label}
            </NextLink>
          ))}
          {isLoggedIn && (
            <div className="flex items-center gap-4">
              <NextLink
                href="/dashboard/posts/new"
                className="bg-orange-500 text-white text-xs font-bold px-5 py-2 rounded-full hover:bg-orange-600 transition-all duration-200 shadow-sm shadow-orange-200 active:scale-95"
              >
                Novo Post
              </NextLink>
              <button
                onClick={() => signOut()}
                className="text-gray-500 hover:text-orange-500 transition-colors"
                aria-label="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-gray-600 hover:text-orange-500 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      {isOpen && (
        <div className="fixed w-96 h-96 inset-0 top-16 bg-white z-40 md:hidden animate-fade-in">
          <div className="flex flex-col p-6 gap-6">
            {navLinks.map((link) => (
              <NextLink
                key={link.href}
                href={link.href}
                className="text-lg font-bold text-gray-900 hover:text-orange-500 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </NextLink>
            ))}
            {isLoggedIn && (
              <>
                <NextLink
                  href="/dashboard/posts/new"
                  className="bg-orange-500 text-white text-center font-bold py-4 rounded-2xl hover:bg-orange-600 transition-all shadow-lg shadow-orange-100"
                  onClick={() => setIsOpen(false)}
                >
                  Novo Post
                </NextLink>
                <button
                  onClick={async () => {
                    await signOut();
                    window.location.href = '/';
                  }}
                  className="flex items-center justify-center gap-2 text-lg font-bold text-gray-500 hover:text-orange-500 transition-colors py-2"
                >
                  <LogOut size={20} />
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
