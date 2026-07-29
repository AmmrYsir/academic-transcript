import { Component } from 'solid-js';

export const SignaturesBlock: Component = () => {
  return (
    <div class="mt-20 flex justify-between items-start pt-12 relative z-10">
      <div class="w-64 text-center">
        <div class="h-24 flex items-center justify-center mb-2 overflow-hidden">
          <img
            alt="Registrar Signature"
            class="max-h-full opacity-80"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHcBRB6it3ijOpqcRiBS0cUnE1kEVJze13Y3NHpkzbNtU3n5YoUqt5A25GHQHGioLzfQeyBwl0ipXZtH_ufBoavr4wDzZ1EGtCNqsy8OrsPtCusX7-DtBJh-a8Jw2DFkhhVTxBLYxRXxfG8fzQ0hqT7i_f_DK6OZyN2SoH4x0YzzOiVEk7UllPpe1lLIUJw_IshT4L3R8YzvGHvfs1oeEWYWMMH_l4l4U25PnF8UY8GO892JwgHcgcAFPyH9aMGloKG7hBsMhCvBY"
          />
        </div>
        <div class="border-t border-on-surface pt-2">
          <p class="font-body-md font-bold text-on-surface uppercase">Dr. Helena Vance</p>
          <p class="font-caption text-secondary">University Registrar</p>
        </div>
      </div>
      <div class="w-32 h-32 flex items-center justify-center">
        <div class="w-28 h-28 border-4 border-double border-primary rounded-full flex items-center justify-center p-2 relative">
          <div class="text-[8px] font-bold text-center uppercase text-primary leading-none">
            Official Seal of the Registrar<br />
            <span class="material-symbols-outlined text-2xl my-1">verified</span><br />
            Authenticated
          </div>
        </div>
      </div>
      <div class="w-64 text-center">
        <div class="h-24 flex items-center justify-center mb-2 overflow-hidden">
          <img
            alt="Dean Signature"
            class="max-h-full opacity-80"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBn7WygKv-pGsW8NVp4UTFumk4g13Djcp4Fy-WNjS9QQcktKRy4webcXBU8YTcvNFCyZ1pR0EyaXZbfkDypSyzIwWHCE-ySbt5V1vD2mjzCPe0Xmer-YKNNjlgJVJ-kF3j96xvDYwx7syKGSOO4mvQ4r_r4aXak3kK-NpvBKNybUekUrSnWPQ3U8WUbRzNZaKxxPrEijbT28juYzQhhjHCwsdxXXe_70aS1zNqPwy7tVKQ5KWOH3W8T99sfCbt5cSn4kY3wQFffRqA"
          />
        </div>
        <div class="border-t border-on-surface pt-2">
          <p class="font-body-md font-bold text-on-surface uppercase">Prof. Marcus Sterling</p>
          <p class="font-caption text-secondary">Dean of Computer Science</p>
        </div>
      </div>
    </div>
  );
};
