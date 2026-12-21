import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PRICING_PLANS } from '../src/data/pricing-plans.data.ts';
import {
  buildPlanSignupUrl,
  formatBrlPrice,
  formatPlanQuotaCell,
  getPlanDisplayPrice,
} from '../src/lib/pricing.ts';

function findPlanByCode(code: string) {
  const found = PRICING_PLANS.find((plan) => plan.code === code);
  assert.ok(found, `Plano ${code} não encontrado`);
  return found;
}

test('Planos: catálogo possui exatamente 7 planos na ordem esperada', () => {
  assert.equal(PRICING_PLANS.length, 7);
  assert.deepEqual(
    PRICING_PLANS.map((plan) => plan.code),
    [
      'ATLETA_PRO',
      'RESPONSAVEL_PRO',
      'FAMILY',
      'COACH_START',
      'COACH_PRO',
      'CT_PERFORMANCE',
      'CT_FULL',
    ],
  );
});

test('Planos: valores mensais e anuais do Atleta Pro e Academia Full conferem', () => {
  const atleta = findPlanByCode('ATLETA_PRO');
  const full = findPlanByCode('CT_FULL');
  assert.equal(atleta.monthlyPrice, 19.99);
  assert.equal(atleta.annualPrice, 199.99);
  assert.equal(atleta.extraAthletePrice, null);
  assert.equal(full.monthlyPrice, 499.99);
  assert.equal(full.annualPrice, 4999.99);
  assert.equal(full.extraAthletePrice, 4.9);
});

test('Planos: Responsável Pro e Família conferem preços, cotas e texto de tabela', () => {
  const guardian = findPlanByCode('RESPONSAVEL_PRO');
  const family = findPlanByCode('FAMILY');
  assert.equal(guardian.monthlyPrice, 19.99);
  assert.equal(guardian.annualPrice, 199.99);
  assert.equal(guardian.athletesQuota, 0);
  assert.equal(formatPlanQuotaCell(guardian), 'Só responsável');
  assert.equal(family.monthlyPrice, 29.99);
  assert.equal(family.annualPrice, 299.99);
  assert.equal(family.athletesQuota, 3);
  assert.equal(formatPlanQuotaCell(family), '3 dependentes');
});

test('Planos: formatBrlPrice formata moeda brasileira com espaço padrão', () => {
  assert.equal(formatBrlPrice(19.99), 'R$ 19,99');
  assert.equal(formatBrlPrice(2999.99), 'R$ 2.999,99');
});

test('Planos: getPlanDisplayPrice alterna entre mensal e anual', () => {
  const coachPro = findPlanByCode('COACH_PRO');
  const mensal = getPlanDisplayPrice(coachPro, 'mensal');
  const anual = getPlanDisplayPrice(coachPro, 'anual');
  assert.equal(mensal.formatted, 'R$ 79,99');
  assert.equal(mensal.periodLabel, '/mês');
  assert.equal(anual.formatted, 'R$ 799,99');
  assert.equal(anual.periodLabel, '/ano');
});

test('Planos: buildPlanSignupUrl envia perfil, plano, ciclo e origem=lp_pricing', () => {
  const coachUrl = buildPlanSignupUrl(findPlanByCode('COACH_PRO'), 'anual');
  assert.ok(coachUrl.includes('perfil=TREINADOR'));
  assert.ok(coachUrl.includes('plano=COACH_PRO'));
  assert.ok(coachUrl.includes('ciclo=anual'));
  assert.ok(coachUrl.includes('origem=lp_pricing'));

  const guardianUrl = buildPlanSignupUrl(findPlanByCode('RESPONSAVEL_PRO'), 'mensal');
  assert.ok(guardianUrl.includes('perfil=RESPONSAVEL'));
  assert.ok(guardianUrl.includes('plano=RESPONSAVEL_PRO'));
  assert.ok(guardianUrl.includes('ciclo=mensal'));

  const familyUrl = buildPlanSignupUrl(findPlanByCode('FAMILY'), 'anual');
  assert.ok(familyUrl.includes('perfil=RESPONSAVEL'));
  assert.ok(familyUrl.includes('plano=FAMILY'));
  assert.ok(familyUrl.includes('ciclo=anual'));
});
