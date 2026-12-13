// Laboratory and equipment data, copied from the previous department site.

export interface Equipment {
  model: string;
  spec?: string;
  quantity?: string;
}

export const LABS: { id: string; name: string; size?: string; items: Equipment[] }[] = [
  {
    id: "software-laboratory",
    name: "Software Laboratory",
    size: "1000 sq ft",
    items: [
      { model: "280 G1 MT Business PC", spec: "Intel® Core™ i3-4170 CPU @ 3.70GHz, RAM 4GB, HDD 500GB", quantity: "08" },
      { model: "HP Pro Desk Desktop Computers", spec: "Intel® Core™ i5-6500 CPU @ 3.20GHz, RAM 4GB, HDD 1TB", quantity: "10" },
      { model: "Acer Variton Desktop Computers", spec: "Intel® Core™ i5-3340S CPU @ 2.80GHz, RAM 4GB, HDD 500GB", quantity: "22" },
      { model: "Vostro Desktop Computers", spec: "Intel® Core™ i5-3470 CPU @ 3.20GHz, RAM 4GB, HDD 1TB", quantity: "03" },
      { model: "Lenovo Desktop Computers", spec: "Intel® Core™ i5-3470 CPU @ 3.20GHz, RAM 4GB, HDD 1TB", quantity: "05" },
    ],
  },
  {
    id: "network-laboratory",
    name: "Network Laboratory",
    size: "1000 sq ft",
    items: [
      { model: "DELL OPTIPLEX 390", spec: "Core i3 3rd Gn. Compatible Motherboard, RAM 2GB, HDD 500GB", quantity: "03" },
      { model: "Dell OptiPlex 390", spec: "Core i3 3rd Gn. Compatible Motherboard, RAM 2GB, HDD 500GB", quantity: "05" },
      { model: "Dell OptiPlex 5060", spec: "Intel Corei5, RAM 8GB, HDD 1TB", quantity: "02" },
      { model: "Acer Variton Desktop Computers", spec: "Corei5 7th Gen., 8GB RAM, 1TB HDD", quantity: "01" },
      { model: "HP 280 G1 MT", spec: "Intel Core i5 with (3 Ghz, 4 MB Cach, 2 Cores), 4GB SD RAM, HDD 1TB", quantity: "07" },
      { model: "HP 280 G3MT", spec: "Corei5, 8GB, 1TB", quantity: "01" },
      { model: "HP Prodesk 600 G1 MT", spec: "Intel Core i5 6th Gn. 3 Ghz, RAM 4GB DDR4, HDD 1TB", quantity: "06" },
      { model: "HP Pro 3090 MT", spec: "Dual Core E6660 Processor, Intel G43 Express, 2x2 GB DDR3 RAM HDD 500GB", quantity: "03" },
      { model: "HP Pro 3330 MT", spec: "Intel Core i3 3rd Gn. Compatible Motherboard, RAM 2GB, HDD 500GB", quantity: "09" },
    ],
  },
  {
    id: "multimedia-lab",
    name: "Multimedia Lab",
    size: "750 sq ft",
    items: [
      { model: "HP Desktop", spec: "Intel Core i3, 4th Gen, RAM 4 GB, HDD 500 GB", quantity: "02" },
      { model: "HP Desktop", spec: "Intel Core i5, 7th Gen, RAM 8 GB, HDD 1 TB", quantity: "12" },
      { model: "ACER", spec: "Intel Core i5, 7th Gen, RAM 8 GB, HDD 1 TB", quantity: "01" },
      { model: "LENOVO", spec: "Intel Core i5, 4th Gen, RAM 4 GB, HDD 1 TB", quantity: "02" },
      { model: "HP Desktop Computers", spec: "Intel Core i5, 6th Gen, RAM 4 GB, HDD 1 TB", quantity: "10" },
      { model: "ACER Desktop", spec: "Intel Core i5, 7th Gen, RAM 8 GB, HDD 1 TB", quantity: "05" },
      { model: "Assembled Desktop Computer", spec: "intel core Quad p4, RAM 4 GB, HDD 160GB", quantity: "01" },
    ],
  },
  {
    id: "software-laboratory-2",
    name: "Software Laboratory 2",
    size: "700 sq ft",
    items: [
      { model: "Assembled Desktop Computers", spec: "Intel Corei5, RAM 4GB, HDD 1TB", quantity: "03" },
      { model: "Assembled Desktop Computers", spec: "Intel Corei5, RAM 4GB, HDD 500GB", quantity: "02" },
      { model: "Assembled Desktop Computers", spec: "Core2 Quad, RAM 8GB, HDD 1TB", quantity: "05" },
      { model: "Assembled Desktop Computers", spec: "Core2 Quad, RAM 8GB, HDD 500GB", quantity: "02" },
      { model: "Assembled Desktop Computers", spec: "Core2 Quad, RAM 4GB, HDD 250GB", quantity: "05" },
      { model: "HP Prodesk 600 G3 MT", spec: "I5,7GEN,4GB RAM,1TB HDD", quantity: "04" },
      { model: "HP Prodesk 600 G2 MT", spec: "Corei5, 4GB, 1TB", quantity: "01" },
      { model: "HP Pro 3330 MT", spec: "Core i3 3rd Gn. Compatible Motherboard, RAM 2GB, HDD 500GB", quantity: "01" },
      { model: "DELL OPTILEX 390", spec: "Core i3 3rd Gn. Compatible Motherboard, RAM 2GB, HDD 500GB", quantity: "01" },
      { model: "HP Prodesk 600 G3 MT", spec: "Dual Core E6660 Processor, Intel G43 Express, 2x2 GB DDR3 RAM HDD 500GB", quantity: "07" },
    ],
  },
  {
    id: "microprocessor-lab",
    name: "Microprocessor Lab",
    size: "1000 sq ft",
    items: [
      { model: "Electro Systems Associates Pvt.Ltd", spec: "16 bit Microprocessor Kit with monitor", quantity: "08" },
      { model: "Vinytics Microprocessor Kit", spec: "16 bit Microprocessor Kit with monitor", quantity: "06" },
    ],
  },
  {
    id: "printers",
    name: "Printers",
    items: [
      { model: "HP LaserJet Pro 400 MFP M427fdn Printer", quantity: "03" },
      { model: "HP LaserJet MFP M26a", quantity: "03" },
      { model: "HP LaserJet M1136 MFP", quantity: "09" },
      { model: "HP PROLIANT DL380 GEN10", quantity: "01" },
      { model: "COLOR LaserJet Pro MFP 377 dw", quantity: "01" },
      { model: "HP Laserjet Pro MFP M226dw", quantity: "01" },
      { model: "HP LaserJet 400 M425DN MFP", quantity: "01" },
      { model: "HP LaserJet 1022", quantity: "01" },
      { model: "HP OfficeJet Pro 6960", quantity: "01" },
      { model: "HP LaserJet 400 M401DN", quantity: "01" },
    ],
  },
  {
    id: "research-lab",
    name: "Research Lab",
    items: [
      { model: "HP Z600 WORKSTATION", quantity: "01" },
      { model: "HP Z640 WORKSTATION", quantity: "04" },
      { model: "HPZ440 WORKSTATION", quantity: "01" },
      { model: "HP All in One PC", quantity: "03" },
      { model: "HP PROLIANT DL380 GEN10", quantity: "01" },
    ],
  },
  {
    id: "project-lab",
    name: "Project Lab",
    items: [
      { model: "HP Desktop Mini Tower", spec: "Intel core i5 12500 12th Gen Processor, Intel H670 Chipset; Hard Drive: 512 GB NVME SSD; Memory: (8x2) 16 GB DDR4 3200 RAM expandable to 64 GB; 19.5” HD TCO’08 certified; 9.5 Slim DVD RW Drive; I/O: WLAN RT ac2x2 +BT 5.5WW, Minimum 3 PCI/PCIe slot, 2x M.2 slot, Min. 10 USB Port, one RJ 45 port, 1 Display Port & 1 HDMI and Audio line in and out both port, Integrated speaker in CPU; Power supply with active PFC minimum 90% -94% efficiency", quantity: "20" },
      { model: "IBM Blade Serve", quantity: "01" },
      { model: "Hadoop Cluster Set-up" },
      { model: "NS-2, NS-3 set up" },
    ],
  },
];

export const SUMMARY: { item: string; quantity: string; detail: string }[] = [
  { item: "Projectors", quantity: "2", detail: "Epson/Benq" },
  { item: "Printers", quantity: "20", detail: "HP series (Laser Jet)" },
  { item: "Laptops", quantity: "22", detail: "HP series (i5 onwards)" },
  { item: "Workstations", quantity: "5", detail: "HP Z440, HP Z600, HP Z640" },
  { item: "Servers", quantity: "4", detail: "IBM Server System x3650 M3, HP Proliant DL160 G9" },
  { item: "Desktops", quantity: "270", detail: "Branded i5 8GB RAM desktops, Assembled i5, 8GB desktops, HP Desktop Mini Tower" },
  { item: "Laboratory (Microprocessor) 8086 kit", quantity: "15", detail: "Electro Systems Associates Pvt. Ltd Vinytics Microprocessor Kit" },
  { item: "Laboratories (software)", quantity: "5", detail: "with projector facilities: 03" },
  { item: "Seminar Halls", quantity: "2", detail: "with projector facilities: 02" },
  { item: "Class Room", quantity: "5", detail: "with projector facilities: 05" },
];
