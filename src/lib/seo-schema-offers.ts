import { getCanonicalUrl } from '@/config/site.config';
import { PRICING_PLANS } from '@/data/pricing-plans.data';

export function buildPricingOffers() {
  const pricingUrl = `${getCanonicalUrl()}/#planos`;
  const highPrice = Math.max(...PRICING_PLANS.map((plan) => plan.annualPrice)).toFixed(2);

  const offers = [
    {
      '@type': 'Offer',
      name: 'Degustação (5 partidas)',
      price: '0',
      priceCurrency: 'BRL',
      availability: 'https://schema.org/OnlineOnly',
      url: pricingUrl,
      description: 'Cota inicial de 5 partidas sem custos e sem cartão de crédito.',
    },
    ...PRICING_PLANS.map((plan) => ({
      '@type': 'Offer',
      name: plan.name,
      price: plan.monthlyPrice.toFixed(2),
      priceCurrency: 'BRL',
      availability: 'https://schema.org/OnlineOnly',
      url: pricingUrl,
      description: plan.description,
      priceSpecification: [
        {
          '@type': 'UnitPriceSpecification',
          price: plan.monthlyPrice.toFixed(2),
          priceCurrency: 'BRL',
          unitCode: 'MON',
          billingDuration: 1,
        },
        {
          '@type': 'UnitPriceSpecification',
          price: plan.annualPrice.toFixed(2),
          priceCurrency: 'BRL',
          unitCode: 'ANN',
          billingDuration: 1,
        },
      ],
    })),
  ];

  return {
    '@type': 'AggregateOffer',
    lowPrice: '0',
    highPrice,
    priceCurrency: 'BRL',
    offerCount: offers.length,
    description:
      'Cota inicial de 5 partidas sem custos para degustação, além de planos mensais (a partir de R$ 19,99/mês) e anuais com desconto.',
    offers,
  };
}
