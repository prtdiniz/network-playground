import { useState } from 'react';

export type FocusStepId =
  'ip' | 'cidr' | 'visualization' | 'results' | 'bits' | 'explanation';

export type FocusStep = {
  id: FocusStepId;
  title: string;
  description: string;
};

export const focusSteps: FocusStep[] = [
  {
    id: 'ip',
    title: 'Escolha o IP',
    description: 'Comece definindo o endereco que sera analisado.',
  },
  {
    id: 'cidr',
    title: 'Escolha o CIDR',
    description: 'Ajuste o prefixo e observe como ele muda a rede.',
  },
  {
    id: 'visualization',
    title: 'Veja a divisao da rede',
    description: 'Acompanhe a barra de enderecamento e a arvore de sub-redes.',
  },
  {
    id: 'results',
    title: 'Veja os calculos',
    description: 'Confira network, broadcast, mascara, wildcard e hosts.',
  },
  {
    id: 'bits',
    title: 'Veja os bits',
    description: 'Compare bits de rede, hosts e bits emprestados.',
  },
  {
    id: 'explanation',
    title: 'Leia a explicacao',
    description: 'Feche o raciocinio com a justificativa passo a passo.',
  },
];

export function useFocusFlow() {
  const [active, setActive] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const currentStep = focusSteps[stepIndex];

  function toggle() {
    setActive((current) => !current);
  }

  function next() {
    setStepIndex((current) => Math.min(current + 1, focusSteps.length - 1));
  }

  function previous() {
    setStepIndex((current) => Math.max(current - 1, 0));
  }

  function goTo(index: number) {
    setStepIndex(Math.min(Math.max(index, 0), focusSteps.length - 1));
  }

  return {
    active,
    currentStep,
    focusSteps,
    isFirstStep: stepIndex === 0,
    isLastStep: stepIndex === focusSteps.length - 1,
    stepIndex,
    goTo,
    next,
    previous,
    toggle,
  };
}
