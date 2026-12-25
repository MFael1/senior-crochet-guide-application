import React from 'react';
import * as FL from './scenes/firstLoops';
import * as ST from './scenes/stitches';

export const ILLUSTRATIONS: Record<string, () => React.ReactNode> = {
  'slipknot-1': FL.SlipKnot1,
  'slipknot-2': FL.SlipKnot2,
  'slipknot-3': FL.SlipKnot3,
  'slipknot-4': FL.SlipKnot4,
  'slipknot-5': FL.SlipKnot5,
  'slipknot-6': FL.SlipKnot6,
  'chain-1': FL.Chain1,
  'chain-2': FL.Chain2,
  'chain-3': FL.Chain3,
  'sc-1': ST.Sc1,
  'sc-2': ST.Sc2,
  'sc-3': ST.Sc3,
  'sc-4': ST.Sc4,
  'sc-5': ST.Sc5,
  'sc-6': ST.Sc6,
  'sc-7': ST.Sc7,
  'sc-8': ST.Sc8,
  'sc-9': ST.Sc9,
  'sc-10': ST.Sc10,
};
