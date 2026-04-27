export interface CharacterData {
  id: string;
  name: string;
  movie: string;
  year: number;
  dialogue: string;
  fact: string;
  imageUrl: string;
  headshotUrl: string;
  label?: string;
  position: { top: string; left: string };
  glowColor: 'mint' | 'pink' | 'gold' | 'white';
}

export const CHARACTERS: CharacterData[] = [
  {
    id: 'mogambo',
    name: 'Mogambo',
    movie: 'Mr. India',
    year: 1987,
    dialogue: '"Mogambo Khush Hua!"',
    fact: 'The character was inspired by Bond villains and required hours of makeup.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBl79jEkp5B1L2e_XgHH8LTy7IvpndRinLKT0ICI5AFsQbUFOpUDpnGWV99M7EGOp7BM41Ijp1_obQCJ9hEv1y_aAoHMx05dYSIozMYNsJ0k3ioNF-lX0t7F41dBgj4yeyIDrVY6oiedUwX6q7iNQmzcwgTytpwuLSl6SoImiUespeuBJFADLTjvi4ZaqMO4HdvhqihYqnicGK99Vr303qN6dtb4AoJd6CwkHdMnaIUhlgxcwtB8rdY6wTzB9c9osJJhJaV5njgfVQ',
    headshotUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7-CZjqEAsTRg0TdNSHV2fyqUhf66vSD4c1OOHGc6qL9gasUulBQuPyZDWrnY5oYHr5ot1r7RkcBTY9FIjs1nZE7WNCqgDJdDB7hXm9OkjzS1rK70G9dOO088QCe49KUFGWML6oH9_lNj_a2nXSyeYqn6jPxCPXBfBB9wuFQHFX3iwN-2UGPk_QSjo5wN-jWktQIJ58aRwfxHHErzVrVh9gxAeP9bRemsh057rZ1wD9IrOxgZnjsKassRyk_V92OwhNt-vTaUNlhA',
    label: 'MOGAMBO KHUSH HUA',
    position: { top: '25%', left: '50%' },
    glowColor: 'white'
  },
  {
    id: 'raj',
    name: 'Raj Malhotra',
    movie: 'DDLJ',
    year: 1995,
    dialogue: '"Bade bade deshon mein aisi chhoti chhoti baatein hoti rehti hain, Senorita."',
    fact: "Raj's leather jacket was bought by Uday Chopra for $400 in New York.",
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD90REBNuBDLjRrKXJKt5ViChiykvUqyvRG1b_vnn_nOB9sfm7Nm2-_VnO6iUSK3mZxTdGgAkLhwziBc6rCpKqGmAokF3sunb9VxJC7ILaRL5EMWE7vscl4cI7Y2AHQ5Y9wFIh5EpAxhj_Jb8D1F8tWggB-_cy_rFeKtNrW1B8-X7RLT722rqsWr1in7tkgZbOzgvI-O84wvGDOkC6uShqMw7seh3QTRLAft16QE9-dJFkX6yvW6R5rYFjRKmKEhj4VFM3dAZ56Gco',
    headshotUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQGOSw7kuiIA27odcYPReRziqOflVWcN14Rarwo2m098uorcJQ11YTHZqmbuduU1ma4CY5vPJtQQSKH8zhfSndGQ-G8HnH39HchQZrZCwAdz4nzm9sVRZ8uVN5Sp9I6lxIJ1FOVp_sFjqQW_CMnl3r_Amc1xuRVs3EgyKbsUlrLMyCDHCoH9WIgB7MFMRn5y85nq0ia-8OAeAQiwQWBK_xYEodzBF0VLIoppyLmcdCv7CgPOv6QtiN_uNZKe7IOhRkboQsWW1Ek_U',
    position: { top: '50%', left: '25%' },
    glowColor: 'mint'
  },
  {
    id: 'simran',
    name: 'Simran Singh',
    movie: 'DDLJ',
    year: 1995,
    dialogue: '"Ja Simran ja, jee le apni zindagi!"',
    fact: 'The iconic mustard field scene was shot in Gurgaon, Haryana.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOqYExAgUcvfipDn-pc5c_HEcoq-1EZOJyekEdVT-731u3do-QN-5pmPrAPuMHzXsScVbjBIl_NN_08IZdXRJiNwHK7xvYyNjg3qulszsv46e1G778J_LgIN655k6PeVY4lhx6DctijQLapfkzfsmsdEpEY9wzYo58lknOihru-U_sVLNTBxF1XzCocf9vl-dAO0gfHL7GAAtZ1VDvaChmSFvLg7ZztazAHSerJudmSoxIjztjOLWyp7qzb2Atg6ht6Uil6fe8Pkc',
    headshotUrl: 'https://images.unsplash.com/photo-1589225529329-9611b2971a46?q=80&w=200&auto=format&fit=crop', // Fallback as none provided in HTML for Simran
    position: { top: '50%', left: '75%' },
    glowColor: 'white'
  },
  {
    id: 'anjali',
    name: 'Anjali Sharma',
    movie: 'KKHH',
    year: 1998,
    dialogue: '"Kuch kuch hota hai Rahul, tum nahi samjhoge."',
    fact: 'Kajol actually fell off a bicycle and lost her memory for a few days during shooting.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuxbeWmTWTsJBvg6rcMSPsKIBHnrT6VkK2fD7HmaFmb59RVIeLw9EOA1ecSlCEfiMBkZCiEeDzDAblf2wQ12RKKRgZrYuSzPPRKuOK0A1zAcAKWGeqGb9AFmZRzRHFikXQSd5YqzgNIoaBPiVnR2tcuata3PNLUX8SmSEuJ2zMt3c7K8ulqOJ7gTxawOFWygCah6i3mqB4SUgeOMIxkT14EU_fJQoJ7K3QVkRrUvWbsN0vOmu5o08soRJte-BZatTlAk4efSlfzWI',
    headshotUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de2102?q=80&w=200&auto=format&fit=crop',
    position: { top: '66%', left: '33%' },
    glowColor: 'gold'
  },
  {
    id: 'shanti',
    name: 'Shanti Priya',
    movie: 'Om Shanti Om',
    year: 2007,
    dialogue: '"Ek chutki sindoor ki keemat tum kya jaano Ramesh babu."',
    fact: 'Deepika Padukone made her Bollywood debut with this film.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8RtKG_6No8R_i7wAvE_s1prL2oTTXDnQ7NLr9w0fG6mZOjMmk8zngF5v7hXuBUe5sClU_Qdn12Xd0OHNk8GkWGrUE0NAgIByAIh6KIzCvKU3iv0RYFz33uJtPL4Axn6sbG47CLvGIrfRErFULmEMbLCd5qbD8w2a1NjbP8SygXn0k5EUteabhDZaspMEF0u8ixgnnpoJJlV8kJHuXjeoQ5G-uGDnpAkM0i15RTzIkVBTwz8oTx795ab5aa_3CJ5znWFui2zhf6-Q',
    headshotUrl: 'https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?q=80&w=200&auto=format&fit=crop',
    position: { top: '75%', left: '66%' },
    glowColor: 'pink'
  },
  {
    id: 'gogo',
    name: 'Crime Master Gogo',
    movie: 'Andaz Apna Apna',
    year: 1994,
    dialogue: '"Aankhen nikaal kar gotiyaan khelunga!"',
    fact: 'Crime Master Gogo is supposedly the nephew of Mogambo.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoty7Qj7hBHT4OtDX14RlxwVo3SfPMnGuMMjyINbB-UQ8eWs2ui1b7hwRLQWSET0fzhTeZY9rLoyCZiZGBU2cioaleOXrs6Qsnm73qDjNjlxVV1dmFhE5F35y_iTPF7Czsl05E_8J6ymov9KN2C1h_-MgcUTG0RSBdGqMDzuL9tUCGZzHCzQ9XnRa3zN77GNr3ToWx4BMDlBxAmXm4-qYO5bZPHkIQveFLcisQZDuwWVTqTG3zmhcsctm_-nJkI0M7SsYlW6FtKLM',
    headshotUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=200&auto=format&fit=crop',
    position: { top: '33%', left: '63%' },
    glowColor: 'gold'
  }
];
