export type Lang = 'en' | 'es' | 'fr' | 'de' | 'ru' | 'ja' | 'hi' | 'zh' | 'ar' | 'th';

export interface Translations {
  dir: 'ltr' | 'rtl';
  nativeName: string;
  locale: string;
  nav: {
    title: string;
    calculator: string;
    settings: string;
    about: string;
    offline: string;
    developed: string;
  };
  common: {
    save: string;
    saved: string;
    reset: string;
    share: string;
    export: string;
    cancel: string;
    close: string;
    loading: string;
    yes: string;
    no: string;
    currency: string;
    years: string;
    year: string;
    kw: string;
    kwh: string;
    tonnes: string;
    optional: string;
    preview: string;
    remove: string;
    status: string;
  };
  calc: {
    title: string;
    subtitle: string;
    customerInfo: string;
    customerName: string;
    customerNamePlaceholder: string;
    customerAddress: string;
    customerAddressPlaceholder: string;
    systemParams: string;
    systemSize: string;
    systemCost: string;
    costPerKw: string;
    specificYield: string;
    selfConsumption: string;
    exportTariff: string;
    electricityPrice: string;
    advancedSettings: string;
    showAdvanced: string;
    hideAdvanced: string;
    panelDegradation: string;
    systemLosses: string;
    systemLifetime: string;
    electricityInflation: string;
    results: string;
    paybackPeriod: string;
    annualSavings: string;
    totalSavings: string;
    netProfit: string;
    roiPercent: string;
    co2Reduction: string;
    annualGeneration: string;
    breakEvenYear: string;
    yearlyBreakdown: string;
    yearCol: string;
    generationCol: string;
    savingsCol: string;
    cumulativeCol: string;
    netCol: string;
    breakEven: string;
    exportPDF: string;
    shareLink: string;
    linkCopied: string;
    resetInputs: string;
    cumulativeSavings: string;
    yr: string;
    total: string;
    year1Output: string;
    year1Savings: string;
    simplePayback: string;
    afterSystemCost: string;
    returnOnInvestment: string;
    overYears: string;
    co2Trees: string;
    tooltipSystemSize: string;
    tooltipSystemCost: string;
    tooltipCostPerKw: string;
    tooltipElectricityPrice: string;
    tooltipExportTariff: string;
    tooltipSelfConsumption: string;
    tooltipSpecificYield: string;
    tooltipDegradation: string;
    tooltipInflation: string;
    tooltipLifetime: string;
    generatingPdf: string;
    notAvailable: string;
  };
  settings: {
    title: string;
    subtitle: string;
    companyProfile: string;
    companyName: string;
    companyNamePlaceholder: string;
    email: string;
    phone: string;
    website: string;
    address: string;
    logo: string;
    uploadLogo: string;
    changeLogo: string;
    removeLogo: string;
    logoHint: string;
    branding: string;
    primaryColour: string;
    primaryColourHint: string;
    secondaryColour: string;
    secondaryColourHint: string;
    footerText: string;
    footerTextPlaceholder: string;
    brandPreviewHint: string;
    countryPresets: string;
    selectCountry: string;
    applyPreset: string;
    solarAssumptions: string;
    specificYield: string;
    panelDegradation: string;
    systemLosses: string;
    systemLifetime: string;
    financialAssumptions: string;
    electricityPrice: string;
    electricityInflation: string;
    discountRate: string;
    defaultCostPerKw: string;
    currency: string;
    currencySymbol: string;
    saveSettings: string;
    settingsSaved: string;
    resetDefaults: string;
    exportSettings: string;
    importSettings: string;
    importSuccess: string;
    importError: string;
    portabilityTitle: string;
    portabilityDescription: string;
    confirmReset: string;
    logoPreviewAlt: string;
  };
  about: {
    heroTitle: string;
    heroVersion: string;
    heroDescription: string;
    aboutApp: string;
    aboutAppTitle: string;
    aboutParagraphs: string[];
    featuresTitle: string;
    features: {
      roi: { title: string; description: string };
      pdf: { title: string; description: string };
      defaults: { title: string; description: string };
      countries: { title: string; description: string };
      offline: { title: string; description: string };
      privacy: { title: string; description: string };
    };
    methodologyTitle: string;
    formulas: Array<{ name: string; formula: string; note: string }>;
    quickStartTitle: string;
    steps: Array<{ title: string; desc: string }>;
    privacyTitle: string;
    privacyStorage: { title: string; desc: string };
    privacyAnalytics: { title: string; desc: string };
    privacyNoAccounts: { title: string; desc: string };
    developerTitle: string;
    developerSubtitle: string;
    developerDesc1: string;
    developerDesc2: string;
  };
  pdf: {
    reportTitle: string;
    preparedFor: string;
    date: string;
    systemOverview: string;
    systemSize: string;
    systemCost: string;
    specificYield: string;
    selfConsumption: string;
    exportTariff: string;
    panelDegradation: string;
    systemLosses: string;
    systemLifetime: string;
    electricityPrice: string;
    financialResults: string;
    annualGeneration: string;
    annualSavings: string;
    paybackPeriod: string;
    totalSavings: string;
    netProfit: string;
    roi: string;
    co2Reduction: string;
    co2Banner: string;
    savingsChart: string;
    yearlyBreakdown: string;
    continued: string;
    year: string;
    generation: string;
    savings: string;
    cumulative: string;
    net: string;
    breakEven: string;
    total: string;
    assumptions: string;
    assumptionsList: string[];
    disclaimer: string;
    page: string;
    of: string;
    developedBy: string;
    shivantra: string;
    year1Output: string;
    year1Savings: string;
    simplePayback: string;
    afterSystemCost: string;
    returnOnInvestment: string;
    overYears: string;
    recovering: string;
    profit: string;
    notAvailable: string;
  };
}

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<infer U>
    ? U[]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

function mergeTranslations(base: Translations, overrides: DeepPartial<Translations>): Translations {
  const output = { ...base } as Record<string, unknown>;
  Object.entries(overrides).forEach(([key, value]) => {
    if (Array.isArray(value) || typeof value !== 'object' || value === null) {
      output[key] = value;
      return;
    }
    output[key] = mergeTranslations(
      base[key as keyof Translations] as unknown as Translations,
      value as DeepPartial<Translations>
    );
  });
  return output as unknown as Translations;
}

const en: Translations = {
  dir: 'ltr',
  nativeName: 'English',
  locale: 'en-US',
  nav: {
    title: 'Solar ROI Calculator',
    calculator: 'ROI Calculator',
    settings: 'Company Settings',
    about: 'About',
    offline: '100% offline',
    developed: 'Developed by',
  },
  common: {
    save: 'Save',
    saved: 'Saved',
    reset: 'Reset',
    share: 'Share',
    export: 'Export',
    cancel: 'Cancel',
    close: 'Close',
    loading: 'Loading',
    yes: 'Yes',
    no: 'No',
    currency: 'Currency',
    years: 'years',
    year: 'year',
    kw: 'kW',
    kwh: 'kWh',
    tonnes: 'tonnes',
    optional: 'optional',
    preview: 'Preview',
    remove: 'Remove',
    status: 'Status',
  },
  calc: {
    title: 'Solar ROI Calculator',
    subtitle: 'Enter system parameters below to generate a full financial analysis.',
    customerInfo: 'Customer',
    customerName: 'Customer Name',
    customerNamePlaceholder: 'e.g. John Smith',
    customerAddress: 'Customer Address',
    customerAddressPlaceholder: 'e.g. 45 Main St, Springfield',
    systemParams: 'System Parameters',
    systemSize: 'System Size',
    systemCost: 'Installation Cost',
    costPerKw: 'Cost per kW',
    specificYield: 'Specific Yield',
    selfConsumption: 'Self-Consumption',
    exportTariff: 'Export Tariff',
    electricityPrice: 'Electricity Price',
    advancedSettings: 'Advanced Assumptions',
    showAdvanced: 'Show advanced assumptions',
    hideAdvanced: 'Hide advanced assumptions',
    panelDegradation: 'Panel Degradation',
    systemLosses: 'System Losses',
    systemLifetime: 'System Lifetime',
    electricityInflation: 'Electricity Inflation',
    results: 'Results',
    paybackPeriod: 'Payback Period',
    annualSavings: 'Annual Savings',
    totalSavings: 'Total Savings',
    netProfit: 'Net Profit',
    roiPercent: 'ROI',
    co2Reduction: 'CO2 Reduction',
    annualGeneration: 'Annual Generation',
    breakEvenYear: 'Break-even: Year {year}',
    yearlyBreakdown: 'Year-by-Year Breakdown',
    yearCol: 'Year',
    generationCol: 'Generation (kWh)',
    savingsCol: 'Savings ({symbol})',
    cumulativeCol: 'Cumulative Savings ({symbol})',
    netCol: 'Net Position ({symbol})',
    breakEven: 'Break-even',
    exportPDF: 'Export PDF',
    shareLink: 'Share',
    linkCopied: 'Copied!',
    resetInputs: 'Reset',
    cumulativeSavings: 'Cumulative Savings Over System Lifetime',
    yr: 'Yr',
    total: 'Total',
    year1Output: 'Year 1 output',
    year1Savings: 'Year 1 savings',
    simplePayback: 'Simple payback',
    afterSystemCost: 'After system cost',
    returnOnInvestment: 'Return on investment',
    overYears: 'Over {years} years',
    co2Trees: 'Over {years} years, equivalent to planting about {trees} trees',
    tooltipSystemSize: 'Total installed solar panel capacity in kilowatt-peak.',
    tooltipSystemCost: 'Total cost to install the solar system, including hardware and labour.',
    tooltipCostPerKw: 'Automatically updated when you change system size or total cost.',
    tooltipElectricityPrice: 'Current retail electricity price from the grid.',
    tooltipExportTariff: 'Payment received per kWh exported to the grid.',
    tooltipSelfConsumption: 'Percentage of generated solar power used on-site instead of exported.',
    tooltipSpecificYield: 'Expected annual energy generation per kWp installed.',
    tooltipDegradation: 'Annual reduction in panel output due to aging.',
    tooltipInflation: 'Expected annual increase in grid electricity prices.',
    tooltipLifetime: 'Expected operational lifetime of the solar system.',
    generatingPdf: 'Generating...',
    notAvailable: '—',
  },
  settings: {
    title: 'Company Settings',
    subtitle: 'Configure defaults, branding, and regional parameters.',
    companyProfile: 'Company Profile',
    companyName: 'Company Name',
    companyNamePlaceholder: 'Solar Pro',
    email: 'Email',
    phone: 'Phone',
    website: 'Website',
    address: 'Address',
    logo: 'Company Logo',
    uploadLogo: 'Upload Logo',
    changeLogo: 'Change Logo',
    removeLogo: 'Remove',
    logoHint: 'PNG or JPG, displayed in the sidebar and PDF reports',
    branding: 'Branding',
    primaryColour: 'Primary Brand Color',
    primaryColourHint: 'Used for accents, buttons, and chart lines',
    secondaryColour: 'Secondary Color',
    secondaryColourHint: 'Used for highlights and secondary elements',
    footerText: 'PDF Report Footer Text',
    footerTextPlaceholder: 'Powered by Solar Pro - Clean Energy Solutions',
    brandPreviewHint: 'Brand preview. This is how your sidebar and reports will look.',
    countryPresets: 'Country & Currency',
    selectCountry: 'Select country',
    applyPreset: 'Apply preset',
    solarAssumptions: 'Solar Assumptions',
    specificYield: 'Specific Yield',
    panelDegradation: 'Panel Degradation',
    systemLosses: 'System Losses',
    systemLifetime: 'System Lifetime',
    financialAssumptions: 'Financial Assumptions',
    electricityPrice: 'Default Electricity Price',
    electricityInflation: 'Electricity Price Inflation',
    discountRate: 'Discount Rate',
    defaultCostPerKw: 'Default Cost per kW',
    currency: 'Currency Code',
    currencySymbol: 'Currency Symbol',
    saveSettings: 'Save Settings',
    settingsSaved: 'Saved!',
    resetDefaults: 'Reset to defaults',
    exportSettings: 'Export settings.json',
    importSettings: 'Import settings.json',
    importSuccess: 'Settings imported successfully.',
    importError: 'Import failed.',
    portabilityTitle: 'Settings Portability',
    portabilityDescription: 'Export your configuration to move it between devices, or import a previously saved file.',
    confirmReset: 'Reset all settings to factory defaults?',
    logoPreviewAlt: 'Logo preview',
  },
  about: {
    heroTitle: 'Solar ROI Calculator',
    heroVersion: 'Professional Solar Proposal Tool - v1.0',
    heroDescription: 'A professional browser-based financial analysis tool for solar installation companies. Generate accurate projections, branded PDF proposals, and share results instantly without leaving the browser.',
    aboutApp: 'About the Application',
    aboutAppTitle: 'About the Application',
    aboutParagraphs: [
      'The Solar ROI Calculator is a purpose-built tool for solar installation and consultancy businesses. It helps sales teams produce accurate, data-driven financial analyses during customer meetings.',
      'Enter a customer system size, installation cost, local electricity tariff, and regional solar yield, and the calculator instantly computes the payback period, annual savings, lifetime return on investment, and estimated CO2 reduction.',
      'When you are ready to close a deal, export a polished PDF proposal complete with your company logo, brand colors, contact details, a savings chart, and a year-by-year financial breakdown.',
    ],
    featuresTitle: 'Features',
    features: {
      roi: {
        title: 'Instant ROI Analysis',
        description: 'Calculate payback period, lifetime savings, net profit, and CO2 reduction in real time as you type.',
      },
      pdf: {
        title: 'Branded PDF Reports',
        description: 'Generate professional solar proposal PDFs with your company logo, colors, and contact details in the browser.',
      },
      defaults: {
        title: 'Company Defaults',
        description: 'Save your typical system costs, regional electricity prices, and panel assumptions so every new quote starts pre-filled.',
      },
      countries: {
        title: 'Country Presets',
        description: 'One-click presets load the correct currency, specific yield, and electricity inflation rate.',
      },
      offline: {
        title: 'Works Offline',
        description: 'Installable as a Progressive Web App, the calculator works fully offline for on-site meetings.',
      },
      privacy: {
        title: 'Your Data, Your Device',
        description: 'All company settings and inputs are saved only in your browser. No account is required and no data leaves your device.',
      },
    },
    methodologyTitle: 'Calculation Methodology',
    formulas: [
      {
        name: 'Annual Generation',
        formula: 'System Size (kWp) x Specific Yield (kWh/kWp/yr)',
        note: 'Degradation factor applied each year',
      },
      {
        name: 'Annual Savings',
        formula: 'Self-consumed kWh x Electricity Price + Exported kWh x Export Tariff',
        note: 'Electricity inflation compounded annually',
      },
      {
        name: 'Simple Payback',
        formula: 'System Cost / Year-1 Annual Savings',
        note: 'Conservative estimate without inflation benefit',
      },
      {
        name: 'Total Savings',
        formula: 'Sum of all yearly savings over system lifetime',
        note: 'Accounts for panel degradation and price inflation',
      },
      {
        name: 'CO2 Reduction',
        formula: 'Total Generation (kWh) x 0.5 kg CO2/kWh / 1000',
        note: 'Expressed in tonnes; grid emission factor is a global average',
      },
    ],
    quickStartTitle: 'Quick Start Guide',
    steps: [
      {
        title: 'Configure your company',
        desc: 'Go to Company Settings and enter your logo, contact details, brand colors, and country defaults. Save your changes.',
      },
      {
        title: 'Open the calculator',
        desc: 'Your saved defaults auto-populate the form. Adjust system size and cost for the specific customer.',
      },
      {
        title: 'Review the analysis',
        desc: 'See payback period, annual savings, total ROI, and the cumulative savings chart update in real time.',
      },
      {
        title: 'Export the PDF',
        desc: 'Click Export PDF to download a branded proposal with all results and the savings chart included.',
      },
      {
        title: 'Share the link',
        desc: 'Click Share to copy a link with the calculator inputs encoded for customer review.',
      },
    ],
    privacyTitle: 'Privacy Policy',
    privacyStorage: {
      title: 'Your data stays on your device',
      desc: 'All information you enter is stored in your browser local storage only. It never leaves your device and is never transmitted to any external server or third party.',
    },
    privacyAnalytics: {
      title: 'Google Analytics',
      desc: 'This application uses Google Analytics to collect anonymous usage statistics such as page views and feature interactions so the product can continue to improve.',
    },
    privacyNoAccounts: {
      title: 'No accounts, no login',
      desc: 'There are no user accounts, passwords, or cloud synchronization. The application requires no registration and collects no personal data beyond anonymous analytics.',
    },
    developerTitle: 'About the Developer',
    developerSubtitle: 'Shivantra',
    developerDesc1: 'Shivantra Solutions Private Limited is a software consultancy and development organization delivering customized software and system integrations with over a decade of experience.',
    developerDesc2: 'From simple websites to complex applications, the team has the skills and experience to bring ideas to life for startups and larger organizations alike.',
  },
  pdf: {
    reportTitle: 'SOLAR ROI ANALYSIS REPORT',
    preparedFor: 'Prepared for',
    date: 'Date',
    systemOverview: 'System Overview',
    systemSize: 'System Size',
    systemCost: 'Installation Cost',
    specificYield: 'Specific Yield',
    selfConsumption: 'Self-Consumption',
    exportTariff: 'Export Tariff',
    panelDegradation: 'Panel Degradation',
    systemLosses: 'System Losses',
    systemLifetime: 'System Lifetime',
    electricityPrice: 'Electricity Price',
    financialResults: 'Financial Results',
    annualGeneration: 'Annual Generation',
    annualSavings: 'Annual Savings',
    paybackPeriod: 'Payback Period',
    totalSavings: 'Total Savings',
    netProfit: 'Net Profit',
    roi: 'ROI',
    co2Reduction: 'CO2 Reduction',
    co2Banner: 'CO2 Reduction: {value} tonnes over {years} years (~{trees} trees equivalent)',
    savingsChart: 'Cumulative Savings Over System Lifetime',
    yearlyBreakdown: 'Year-by-Year Financial Breakdown',
    continued: 'Year-by-Year Breakdown (continued)',
    year: 'Year',
    generation: 'Generation (kWh)',
    savings: 'Annual Savings ({symbol})',
    cumulative: 'Cumulative Net ({symbol})',
    net: 'Status',
    breakEven: 'Break-even',
    total: 'Total over {years} years',
    assumptions: 'Assumptions & Disclaimers',
    assumptionsList: [
      'Panel degradation of {degradation}% per year is applied from Year 2 onwards.',
      'Electricity price inflation of {inflation}% per year is compounded annually.',
      'Self-consumption ratio of {selfConsumption}% with the remaining {exported}% exported at {tariff}/kWh.',
      'CO2 reduction is estimated using a grid emission factor of 0.5 kg CO2/kWh.',
      'Results are indicative estimates based on the inputs provided and actual performance may vary.',
      'Savings calculations assume consistent grid usage patterns throughout the system lifetime.',
    ],
    disclaimer: 'This report is generated from the values entered into the calculator.',
    page: 'Page',
    of: 'of',
    developedBy: 'Developed by',
    shivantra: 'Shivantra',
    year1Output: 'Year 1 output',
    year1Savings: 'Year 1 savings',
    simplePayback: 'Simple payback',
    afterSystemCost: 'After system cost',
    returnOnInvestment: 'Return on investment',
    overYears: 'Over {years} years',
    recovering: 'Recovering',
    profit: 'Profit',
    notAvailable: 'N/A',
  },
};

const overrides: Record<Exclude<Lang, 'en'>, DeepPartial<Translations>> = {
  es: {
    nativeName: 'Español',
    locale: 'es-ES',
    nav: { calculator: 'Calculadora ROI', settings: 'Configuración', about: 'Acerca de', offline: '100 % sin conexión', developed: 'Desarrollado por' },
    common: { save: 'Guardar', saved: 'Guardado', reset: 'Restablecer', share: 'Compartir', export: 'Exportar', close: 'Cerrar', loading: 'Cargando', optional: 'opcional', remove: 'Eliminar', status: 'Estado', years: 'años', year: 'año' },
    calc: {
      title: 'Calculadora ROI Solar',
      subtitle: 'Introduce los parámetros del sistema para generar un análisis financiero completo.',
      customerInfo: 'Cliente',
      customerName: 'Nombre del cliente',
      customerAddress: 'Dirección del cliente',
      systemParams: 'Parámetros del sistema',
      systemCost: 'Costo de instalación',
      advancedSettings: 'Supuestos avanzados',
      paybackPeriod: 'Periodo de retorno',
      totalSavings: 'Ahorro total',
      netProfit: 'Beneficio neto',
      co2Reduction: 'Reducción de CO2',
      yearlyBreakdown: 'Desglose año por año',
      exportPDF: 'Exportar PDF',
      linkCopied: 'Copiado',
      resetInputs: 'Restablecer',
      cumulativeSavings: 'Ahorro acumulado durante la vida útil del sistema',
      year1Output: 'Producción del año 1',
      year1Savings: 'Ahorro del año 1',
      simplePayback: 'Retorno simple',
      afterSystemCost: 'Después del costo del sistema',
      returnOnInvestment: 'Retorno de inversión',
      overYears: 'Durante {years} años',
      co2Trees: 'Durante {years} años, equivalente a plantar unas {trees} árboles',
      generatingPdf: 'Generando...',
    },
    settings: {
      title: 'Configuración de la empresa',
      subtitle: 'Configura valores predeterminados, marca y parámetros regionales.',
      companyProfile: 'Perfil de la empresa',
      logoHint: 'PNG o JPG, visible en la barra lateral y en los informes PDF',
      branding: 'Marca',
      countryPresets: 'País y moneda',
      selectCountry: 'Seleccionar país',
      saveSettings: 'Guardar configuración',
      settingsSaved: 'Guardado',
      resetDefaults: 'Restablecer valores',
      portabilityTitle: 'Portabilidad de la configuración',
      portabilityDescription: 'Exporta la configuración para moverla entre dispositivos o importa un archivo guardado.',
      confirmReset: '¿Restablecer toda la configuración a los valores de fábrica?',
      importError: 'La importación falló.',
    },
    about: {
      heroVersion: 'Herramienta profesional de propuestas solares - v1.0',
      aboutAppTitle: 'Acerca de la aplicación',
      featuresTitle: 'Funciones',
      methodologyTitle: 'Metodología de cálculo',
      quickStartTitle: 'Guía rápida',
      privacyTitle: 'Política de privacidad',
      developerTitle: 'Acerca del desarrollador',
    },
    pdf: {
      reportTitle: 'INFORME DE ANÁLISIS ROI SOLAR',
      preparedFor: 'Preparado para',
      systemOverview: 'Resumen del sistema',
      financialResults: 'Resultados financieros',
      yearlyBreakdown: 'Desglose financiero año por año',
      assumptions: 'Supuestos y aclaraciones',
      page: 'Página',
      developedBy: 'Desarrollado por',
      recovering: 'Recuperando',
      profit: 'Ganancia',
    },
  },
  fr: {
    nativeName: 'Français',
    locale: 'fr-FR',
    nav: { calculator: 'Calculateur ROI', settings: 'Paramètres', about: 'À propos', offline: '100 % hors ligne', developed: 'Développé par' },
    common: { save: 'Enregistrer', saved: 'Enregistré', reset: 'Réinitialiser', share: 'Partager', export: 'Exporter', close: 'Fermer', loading: 'Chargement', optional: 'facultatif', remove: 'Supprimer', status: 'Statut', years: 'ans', year: 'an' },
    calc: { title: 'Calculateur ROI Solaire', subtitle: 'Saisissez les paramètres du système pour générer une analyse financière complète.', customerInfo: 'Client', customerName: 'Nom du client', customerAddress: 'Adresse du client', systemCost: 'Coût d’installation', advancedSettings: 'Hypothèses avancées', exportPDF: 'Exporter le PDF', generatingPdf: 'Génération...', cumulativeSavings: 'Économies cumulées sur la durée de vie du système' },
    settings: { title: 'Paramètres de l’entreprise', subtitle: 'Configurez les valeurs par défaut, l’identité visuelle et les paramètres régionaux.', companyProfile: 'Profil de l’entreprise', saveSettings: 'Enregistrer les paramètres', settingsSaved: 'Enregistré', resetDefaults: 'Réinitialiser', confirmReset: 'Réinitialiser tous les paramètres aux valeurs d’usine ?' },
    about: { heroVersion: 'Outil professionnel de proposition solaire - v1.0', featuresTitle: 'Fonctionnalités', methodologyTitle: 'Méthodologie de calcul', quickStartTitle: 'Guide de démarrage rapide', privacyTitle: 'Politique de confidentialité', developerTitle: 'À propos du développeur' },
    pdf: { reportTitle: 'RAPPORT D’ANALYSE ROI SOLAIRE', preparedFor: 'Préparé pour', page: 'Page', developedBy: 'Développé par', recovering: 'Récupération', profit: 'Profit' },
  },
  de: {
    nativeName: 'Deutsch',
    locale: 'de-DE',
    nav: { calculator: 'ROI-Rechner', settings: 'Einstellungen', about: 'Info', offline: '100 % offline', developed: 'Entwickelt von' },
    common: { save: 'Speichern', saved: 'Gespeichert', reset: 'Zurücksetzen', share: 'Teilen', export: 'Exportieren', close: 'Schließen', loading: 'Lädt', optional: 'optional', remove: 'Entfernen', status: 'Status', years: 'Jahre', year: 'Jahr' },
    calc: { title: 'Solar-ROI-Rechner', subtitle: 'Geben Sie die Systemparameter ein, um eine vollständige Finanzanalyse zu erzeugen.', customerInfo: 'Kunde', customerName: 'Kundenname', customerAddress: 'Kundenadresse', systemCost: 'Installationskosten', advancedSettings: 'Erweiterte Annahmen', exportPDF: 'PDF exportieren', generatingPdf: 'Wird erstellt...', cumulativeSavings: 'Kumulierte Einsparungen über die Systemlaufzeit' },
    settings: { title: 'Unternehmenseinstellungen', subtitle: 'Standards, Branding und regionale Parameter konfigurieren.', companyProfile: 'Unternehmensprofil', saveSettings: 'Einstellungen speichern', settingsSaved: 'Gespeichert', resetDefaults: 'Auf Standard zurücksetzen', confirmReset: 'Alle Einstellungen auf Werkseinstellungen zurücksetzen?' },
    about: { heroVersion: 'Professionelles Solar-Angebotstool - v1.0', featuresTitle: 'Funktionen', methodologyTitle: 'Berechnungsmethodik', quickStartTitle: 'Schnellstart', privacyTitle: 'Datenschutz', developerTitle: 'Über den Entwickler' },
    pdf: { reportTitle: 'SOLAR-ROI-ANALYSEBERICHT', preparedFor: 'Erstellt für', page: 'Seite', developedBy: 'Entwickelt von', recovering: 'Erholung', profit: 'Gewinn' },
  },
  ru: {
    dir: 'ltr',
    nativeName: 'Русский',
    locale: 'ru-RU',
    nav: { calculator: 'ROI калькулятор', settings: 'Настройки', about: 'О приложении', offline: '100% офлайн', developed: 'Разработано' },
    common: { save: 'Сохранить', saved: 'Сохранено', reset: 'Сбросить', share: 'Поделиться', export: 'Экспорт', close: 'Закрыть', loading: 'Загрузка', optional: 'необязательно', remove: 'Удалить', status: 'Статус', years: 'лет', year: 'год' },
    calc: { title: 'Калькулятор солнечного ROI', subtitle: 'Введите параметры системы, чтобы получить полный финансовый анализ.', customerInfo: 'Клиент', customerName: 'Имя клиента', customerAddress: 'Адрес клиента', systemParams: 'Параметры системы', systemCost: 'Стоимость установки', advancedSettings: 'Дополнительные допущения', exportPDF: 'Экспорт PDF', shareLink: 'Поделиться', linkCopied: 'Ссылка скопирована', resetInputs: 'Сбросить', cumulativeSavings: 'Накопленная экономия за срок службы системы', generatingPdf: 'Формирование...' },
    settings: { title: 'Настройки компании', subtitle: 'Настройте значения по умолчанию, фирменный стиль и региональные параметры.', companyProfile: 'Профиль компании', saveSettings: 'Сохранить настройки', settingsSaved: 'Сохранено', resetDefaults: 'Сбросить по умолчанию', confirmReset: 'Сбросить все настройки к заводским значениям?' },
    about: { heroVersion: 'Профессиональный инструмент для солнечных предложений - v1.0', featuresTitle: 'Возможности', methodologyTitle: 'Методика расчета', quickStartTitle: 'Быстрый старт', privacyTitle: 'Политика конфиденциальности', developerTitle: 'О разработчике' },
    pdf: { reportTitle: 'ОТЧЕТ ПО АНАЛИЗУ СОЛНЕЧНОГО ROI', preparedFor: 'Подготовлено для', page: 'Страница', of: 'из', developedBy: 'Разработано', recovering: 'Окупаемость', profit: 'Прибыль' },
  },
  ja: {
    nativeName: '日本語',
    locale: 'ja-JP',
    nav: { calculator: 'ROI計算', settings: '設定', about: 'このアプリについて', offline: 'オフライン対応', developed: '開発元' },
    common: { save: '保存', saved: '保存済み', reset: 'リセット', share: '共有', export: '書き出し', close: '閉じる', loading: '読み込み中', optional: '任意', remove: '削除', status: 'ステータス', years: '年', year: '年' },
    calc: { title: '太陽光ROI計算ツール', subtitle: 'システム条件を入力すると、詳細な財務分析を生成できます。', customerInfo: '顧客情報', customerName: '顧客名', customerAddress: '顧客住所', systemParams: 'システム条件', systemCost: '設置費用', costPerKw: 'kWあたり費用', advancedSettings: '詳細条件', exportPDF: 'PDFを書き出す', generatingPdf: '生成中...', cumulativeSavings: 'システム寿命全体の累積削減額' },
    settings: { title: '会社設定', subtitle: '初期値、ブランド、地域条件を設定します。', companyProfile: '会社プロフィール', saveSettings: '設定を保存', settingsSaved: '保存済み', resetDefaults: '初期値に戻す', confirmReset: 'すべての設定を初期値に戻しますか？' },
    about: { heroVersion: 'プロ向け太陽光提案ツール - v1.0', featuresTitle: '機能', methodologyTitle: '計算方法', quickStartTitle: 'クイックスタート', privacyTitle: 'プライバシー', developerTitle: '開発元について' },
    pdf: { reportTitle: '太陽光ROI分析レポート', preparedFor: '提出先', page: 'ページ', developedBy: '開発元', recovering: '回収中', profit: '利益' },
  },
  hi: {
    nativeName: 'हिन्दी',
    locale: 'hi-IN',
    nav: { calculator: 'आरओआई कैलकुलेटर', settings: 'सेटिंग्स', about: 'जानकारी', offline: 'पूरी तरह ऑफलाइन', developed: 'विकसित किया गया' },
    common: { save: 'सहेजें', saved: 'सहेजा गया', reset: 'रीसेट', share: 'शेयर', export: 'एक्सपोर्ट', close: 'बंद करें', loading: 'लोड हो रहा है', optional: 'वैकल्पिक', remove: 'हटाएँ', status: 'स्थिति', years: 'वर्ष', year: 'वर्ष' },
    calc: { title: 'सोलर आरओआई कैलकुलेटर', subtitle: 'पूरा वित्तीय विश्लेषण बनाने के लिए सिस्टम पैरामीटर दर्ज करें।', customerInfo: 'ग्राहक', customerName: 'ग्राहक का नाम', customerAddress: 'ग्राहक का पता', systemParams: 'सिस्टम पैरामीटर', systemCost: 'इंस्टॉलेशन लागत', advancedSettings: 'उन्नत मान्यताएँ', exportPDF: 'PDF डाउनलोड करें', generatingPdf: 'तैयार किया जा रहा है...', cumulativeSavings: 'सिस्टम लाइफटाइम में संचयी बचत' },
    settings: { title: 'कंपनी सेटिंग्स', subtitle: 'डिफ़ॉल्ट, ब्रांडिंग और क्षेत्रीय पैरामीटर कॉन्फ़िगर करें।', companyProfile: 'कंपनी प्रोफ़ाइल', saveSettings: 'सेटिंग्स सहेजें', settingsSaved: 'सहेजा गया', resetDefaults: 'डिफ़ॉल्ट पर रीसेट', confirmReset: 'क्या सभी सेटिंग्स को डिफ़ॉल्ट पर रीसेट करना है?' },
    about: { heroVersion: 'प्रोफेशनल सोलर प्रपोज़ल टूल - v1.0', featuresTitle: 'विशेषताएँ', methodologyTitle: 'गणना पद्धति', quickStartTitle: 'त्वरित शुरुआत', privacyTitle: 'गोपनीयता नीति', developerTitle: 'डेवलपर के बारे में' },
    pdf: { reportTitle: 'सोलर ROI विश्लेषण रिपोर्ट', preparedFor: 'किसके लिए तैयार किया गया', page: 'पृष्ठ', developedBy: 'विकसित किया गया', recovering: 'रिकवरी', profit: 'लाभ' },
  },
  zh: {
    nativeName: '中文',
    locale: 'zh-CN',
    nav: { calculator: 'ROI 计算器', settings: '设置', about: '关于', offline: '完全离线', developed: '开发者' },
    common: { save: '保存', saved: '已保存', reset: '重置', share: '分享', export: '导出', close: '关闭', loading: '加载中', optional: '可选', remove: '移除', status: '状态', years: '年', year: '年' },
    calc: { title: '太阳能 ROI 计算器', subtitle: '输入系统参数以生成完整的财务分析。', customerInfo: '客户', customerName: '客户姓名', customerAddress: '客户地址', systemParams: '系统参数', systemCost: '安装成本', advancedSettings: '高级假设', exportPDF: '导出 PDF', generatingPdf: '生成中...', cumulativeSavings: '系统寿命内累计节省' },
    settings: { title: '公司设置', subtitle: '配置默认值、品牌信息和区域参数。', companyProfile: '公司资料', saveSettings: '保存设置', settingsSaved: '已保存', resetDefaults: '恢复默认', confirmReset: '是否将所有设置恢复为默认值？' },
    about: { heroVersion: '专业太阳能报价工具 - v1.0', featuresTitle: '功能', methodologyTitle: '计算方法', quickStartTitle: '快速开始', privacyTitle: '隐私政策', developerTitle: '关于开发者' },
    pdf: { reportTitle: '太阳能 ROI 分析报告', preparedFor: '报告对象', page: '第', of: '页', developedBy: '开发者', recovering: '回收中', profit: '收益' },
  },
  ar: {
    dir: 'rtl',
    nativeName: 'العربية',
    locale: 'ar-SA',
    nav: { calculator: 'حاسبة العائد', settings: 'الإعدادات', about: 'حول', offline: 'يعمل دون اتصال', developed: 'تم التطوير بواسطة' },
    common: { save: 'حفظ', saved: 'تم الحفظ', reset: 'إعادة تعيين', share: 'مشاركة', export: 'تصدير', close: 'إغلاق', loading: 'جارٍ التحميل', optional: 'اختياري', remove: 'إزالة', status: 'الحالة', years: 'سنة', year: 'سنة' },
    calc: { title: 'حاسبة العائد الشمسي', subtitle: 'أدخل بيانات النظام للحصول على تحليل مالي كامل.', customerInfo: 'العميل', customerName: 'اسم العميل', customerAddress: 'عنوان العميل', systemParams: 'بيانات النظام', systemCost: 'تكلفة التركيب', costPerKw: 'التكلفة لكل كيلوواط', advancedSettings: 'افتراضات متقدمة', exportPDF: 'تنزيل PDF', shareLink: 'مشاركة', linkCopied: 'تم النسخ', resetInputs: 'إعادة تعيين', cumulativeSavings: 'التوفير التراكمي طوال عمر النظام', generatingPdf: 'جارٍ الإنشاء...', notAvailable: 'غير متاح' },
    settings: { title: 'إعدادات الشركة', subtitle: 'اضبط القيم الافتراضية والهوية البصرية والإعدادات الإقليمية.', companyProfile: 'ملف الشركة', saveSettings: 'حفظ الإعدادات', settingsSaved: 'تم الحفظ', resetDefaults: 'استعادة الإعدادات', confirmReset: 'هل تريد إعادة جميع الإعدادات إلى الوضع الافتراضي؟' },
    about: { heroVersion: 'أداة احترافية لعروض الطاقة الشمسية - v1.0', featuresTitle: 'المزايا', methodologyTitle: 'منهجية الحساب', quickStartTitle: 'البدء السريع', privacyTitle: 'سياسة الخصوصية', developerTitle: 'حول المطور' },
    pdf: { reportTitle: 'تقرير تحليل العائد الشمسي', preparedFor: 'معد من أجل', page: 'الصفحة', of: 'من', developedBy: 'تم التطوير بواسطة', recovering: 'استرداد', profit: 'ربح' },
  },
  th: {
    dir: 'ltr',
    nativeName: 'ภาษาไทย',
    locale: 'th-TH',
    nav: { calculator: 'เครื่องคำนวณ ROI', settings: 'การตั้งค่า', about: 'เกี่ยวกับ', offline: 'ทำงานออฟไลน์ได้เต็มรูปแบบ', developed: 'พัฒนาโดย' },
    common: { save: 'บันทึก', saved: 'บันทึกแล้ว', reset: 'รีเซ็ต', share: 'แชร์', export: 'ส่งออก', close: 'ปิด', loading: 'กำลังโหลด', optional: 'ไม่บังคับ', remove: 'ลบ', status: 'สถานะ', years: 'ปี', year: 'ปี' },
    calc: { title: 'เครื่องคำนวณ ROI พลังงานแสงอาทิตย์', subtitle: 'กรอกข้อมูลระบบเพื่อสร้างการวิเคราะห์ทางการเงินแบบครบถ้วน', customerInfo: 'ลูกค้า', customerName: 'ชื่อลูกค้า', customerAddress: 'ที่อยู่ลูกค้า', systemParams: 'ข้อมูลระบบ', systemCost: 'ค่าติดตั้ง', advancedSettings: 'สมมติฐานขั้นสูง', exportPDF: 'ส่งออก PDF', shareLink: 'แชร์', linkCopied: 'คัดลอกแล้ว', resetInputs: 'รีเซ็ต', cumulativeSavings: 'เงินประหยัดสะสมตลอดอายุระบบ', generatingPdf: 'กำลังสร้าง...' },
    settings: { title: 'การตั้งค่าบริษัท', subtitle: 'กำหนดค่าเริ่มต้น แบรนด์ และพารามิเตอร์ตามภูมิภาค', companyProfile: 'ข้อมูลบริษัท', saveSettings: 'บันทึกการตั้งค่า', settingsSaved: 'บันทึกแล้ว', resetDefaults: 'รีเซ็ตค่าเริ่มต้น', confirmReset: 'รีเซ็ตการตั้งค่าทั้งหมดกลับเป็นค่าเริ่มต้นหรือไม่?' },
    about: { heroVersion: 'เครื่องมือเสนอขายโซลาร์ระดับมืออาชีพ - v1.0', featuresTitle: 'คุณสมบัติ', methodologyTitle: 'วิธีคำนวณ', quickStartTitle: 'คู่มือเริ่มต้น', privacyTitle: 'นโยบายความเป็นส่วนตัว', developerTitle: 'เกี่ยวกับผู้พัฒนา' },
    pdf: { reportTitle: 'รายงานวิเคราะห์ ROI พลังงานแสงอาทิตย์', preparedFor: 'จัดทำสำหรับ', page: 'หน้า', of: 'จาก', developedBy: 'พัฒนาโดย', recovering: 'กำลังกู้คืนต้นทุน', profit: 'กำไร' },
  },
};

export const translations: Record<Lang, Translations> = {
  en,
  es: mergeTranslations(en, overrides.es),
  fr: mergeTranslations(en, overrides.fr),
  de: mergeTranslations(en, overrides.de),
  ru: mergeTranslations(en, overrides.ru),
  ja: mergeTranslations(en, overrides.ja),
  hi: mergeTranslations(en, overrides.hi),
  zh: mergeTranslations(en, overrides.zh),
  ar: mergeTranslations(en, overrides.ar),
  th: mergeTranslations(en, overrides.th),
};

export const languageOrder: Lang[] = ['en', 'es', 'fr', 'de', 'ru', 'ja', 'hi', 'zh', 'ar', 'th'];

export const languageFlags: Record<Lang, string> = {
  en: '🇬🇧',
  es: '🇪🇸',
  fr: '🇫🇷',
  de: '🇩🇪',
  ru: '🇷🇺',
  ja: '🇯🇵',
  hi: '🇮🇳',
  zh: '🇨🇳',
  ar: '🇸🇦',
  th: '🇹🇭',
};
