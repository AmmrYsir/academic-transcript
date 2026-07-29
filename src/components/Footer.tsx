import { Component } from 'solid-js';

export const Footer: Component = () => {
  return (
    <footer class="w-full border-t border-outline-variant mt-stack-lg bg-surface-container-lowest dark:bg-surface-container-low footer-links">
      <div class="flex flex-col md:flex-row justify-between items-center px-margin-page py-stack-md max-w-[1200px] mx-auto">
        <div class="mb-4 md:mb-0">
          <p class="font-body-md text-body-md font-semibold text-primary">Registrar Information System v4.2</p>
          <p class="font-caption text-caption text-secondary dark:text-secondary-fixed-dim">
            © 2024 Institutional Registrar Office. Accredited by Higher Education Commission.
          </p>
        </div>
        <div class="flex gap-6">
          <a class="font-caption text-caption text-secondary hover:text-primary transition-colors" href="#">
            Contact Registrar
          </a>
          <a class="font-caption text-caption text-secondary hover:text-primary transition-colors" href="#">
            Privacy Policy
          </a>
          <a class="font-caption text-caption text-secondary hover:text-primary transition-colors" href="#">
            Verification Services
          </a>
        </div>
      </div>
    </footer>
  );
};
