import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PRICING_PLANS } from '../src/data/pricing-plans.data.ts';
import { buildPlanSignupUrl, formatBrlPrice, getPlanDisplayPrice } from '../src/lib/pricing.ts';

test('Planos: catálogo possui exatamente 5 planos na ordem esperada', () => {
  assert.equal(PRICING_PLANS.length, 5);
  assert.deepEqual(
    PRICING_PLANS.map((plan) => plan.code),
    ['ATLETA_PRO', 'COACH_START', 'COACH_PRO', 'CT_PERFORMANCE', 'CT_FULL'],
  );
});

test('Planos: valores mensais e anuais do Atleta Pro e Academia Full conferem', () => {
  const atleta = PRICING_PLANS[0];
  const full = PRICING_PLANS[4];
  assert.equal(atleta.monthlyPrice, 19.99);
  assert.equal(atleta.annualPrice, 199.99);
  assert.equal(atleta.extraAthletePrice, null);
  assert.equal(full.monthlyPrice, 499.99);
  assert.equal(full.annualPrice, 4999.99);
  assert.equal(full.extraAthletePrice, 4.9);
});

test('Planos: formatBrlPrice formata moeda brasileira com espaço padrão', () => {
  assert.equal(formatBrlPrice(19.99), 'R$ 19,99');
  assert.equal(formatBrlPrice(2999.99), 'R$ 2.999,99');
});

test('Planos: getPlanDisplayPrice alterna entre mensal e anual', () => {
  const coachPro = PRICING_PLANS[2];
  const mensal = getPlanDisplayPrice(coachPro, 'mensal');
  const anual = getPlanDisplayPrice(coachPro, 'anual');
  assert.equal(mensal.formatted, 'R$ 79,99');
  assert.equal(mensal.periodLabel, '/mês');
  assert.equal(anual.formatted, 'R$ 799,99');
  assert.equal(anual.periodLabel, '/ano');
});

test('Planos: buildPlanSignupUrl envia perfil, plano, ciclo e origem=lp_pricing', () => {
  const url = buildPlanSignupUrl(PRICING_PLANS[2], 'anual');
  assert.ok(url.includes('perfil=TREINADOR'));
  assert.ok(url.includes('plano=COACH_PRO'));
  assert.ok(url.includes('ciclo=anual'));
  assert.ok(url.includes('origem=lp_pricing'));
});
