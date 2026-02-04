import elementalist from '../assets/classes/elementalist.png';
import guardian from '../assets/classes/guardian.png';
import mesmer from '../assets/classes/mesmer.png';
import necromancer from '../assets/classes/necromancer.png';
import ranger from '../assets/classes/ranger.png';
import revenant from '../assets/classes/revenant.png';
import thief from '../assets/classes/thief.png';
import warrior from '../assets/classes/warrior.png';
import engineer from '../assets/classes/engineer.png';

// renders
import guardianRender from '../assets/class_specs_renders/guardian.webp';
import warriorRender from '../assets/class_specs_renders/warrior.webp';
import engineerRender from '../assets/class_specs_renders/engineer.webp';
import rangerRender from '../assets/class_specs_renders/ranger.webp';
import thiefRender from '../assets/class_specs_renders/thief.webp';
import elementalistRender from '../assets/class_specs_renders/elementalist.webp';
import mesmerRender from '../assets/class_specs_renders/mesmer.webp';
import necromancerRender from '../assets/class_specs_renders/necromancer.webp';
import revenantRender from '../assets/class_specs_renders/revenant.webp';

import dragonhunterRender from '../assets/class_specs_renders/dragonhunter.webp';
import berserkerRender from '../assets/class_specs_renders/berserker.webp';
import scrapperRender from '../assets/class_specs_renders/scrapper.webp';
import druidRender from '../assets/class_specs_renders/druid.webp';
import daredevilRender from '../assets/class_specs_renders/daredevil.webp';
import tempestRender from '../assets/class_specs_renders/tempest.webp';
import chronomancerRender from '../assets/class_specs_renders/chronomancer.webp';
import reaperRender from '../assets/class_specs_renders/reaper.webp';
import heraldRender from '../assets/class_specs_renders/herald.webp';

import firebrandRender from '../assets/class_specs_renders/firebrand.webp';
import spellbreakerRender from '../assets/class_specs_renders/spellbreaker.webp';
import holosmithRender from '../assets/class_specs_renders/holosmith.webp';
import soulbeastRender from '../assets/class_specs_renders/soulbeast.webp';
import deadeyeRender from '../assets/class_specs_renders/deadeye.webp';
import weaverRender from '../assets/class_specs_renders/weaver.webp';
import mirageRender from '../assets/class_specs_renders/mirage.webp';
import scourgeRender from '../assets/class_specs_renders/scourge.webp';
import renegadeRender from '../assets/class_specs_renders/renegade.webp';

import willbenderRender from '../assets/class_specs_renders/willbender.webp';
import bladeswornRender from '../assets/class_specs_renders/bladesworn.webp';
import mechanistRender from '../assets/class_specs_renders/mechanist.webp';
import untamedRender from '../assets/class_specs_renders/untamed.webp';
import specterRender from '../assets/class_specs_renders/specter.webp';
import catalystRender from '../assets/class_specs_renders/catalyst.webp';
import virtuosoRender from '../assets/class_specs_renders/virtuoso.webp';
import harbingerRender from '../assets/class_specs_renders/harbinger.webp';
import vindicatorRender from '../assets/class_specs_renders/vindicator.webp';

import antiquaryRender from '../assets/class_specs_renders/antiquary.jpg';
import luminaryRender from '../assets/class_specs_renders/luminary.jpg';



export enum Classes {
    Guardian = 'Guardian',
    Warrior = 'Warrior',
    Engineer = 'Engineer',
    Ranger = 'Ranger',
    Thief = 'Thief',
    Elementalist = 'Elementalist',
    Mesmer = 'Mesmer',
    Necromancer = 'Necromancer',
    Revenant = 'Revenant'
}

export const ClassIcons = {
    Guardian: guardian,
    Warrior: warrior,
    Engineer: engineer,
    Ranger: ranger,
    Thief: thief,
    Elementalist: elementalist,
    Mesmer: mesmer,
    Necromancer: necromancer,
    Revenant: revenant
} as const;

export const ClassColors = {
    Guardian: '#00C9FF',
    Warrior: '#FFBD37',
    Engineer: '#FF9300',
    Ranger: '#C1FF00',
    Thief: '#FF6565',
    Elementalist: '#DC4E23',
    Mesmer: '#B86EDC',
    Necromancer: '#1FCA74',
    Revenant: '#D02A2A'
} as const;

export const ClassRenders = {
    guardian: guardianRender,
    warrior: warriorRender,
    engineer: engineerRender,
    ranger: rangerRender,
    thief: thiefRender,
    elementalist: elementalistRender,
    mesmer: mesmerRender,
    necromancer: necromancerRender,
    revenant: revenantRender,
    dragonhunter: dragonhunterRender,
    berserker: berserkerRender,
    scrapper: scrapperRender,
    druid: druidRender,
    daredevil: daredevilRender,
    tempest: tempestRender,
    chronomancer: chronomancerRender,
    reaper: reaperRender,
    herald: heraldRender,
    firebrand: firebrandRender,
    spellbreaker: spellbreakerRender,
    holosmith: holosmithRender,
    soulbeast: soulbeastRender,
    deadeye: deadeyeRender,
    weaver: weaverRender,
    mirage: mirageRender,
    scourge: scourgeRender,
    renegade: renegadeRender,
    willbender: willbenderRender,
    bladesworn: bladeswornRender,
    mechanist: mechanistRender,
    untamed: untamedRender,
    specter: specterRender,
    catalyst: catalystRender,
    virtuoso: virtuosoRender,
    harbinger: harbingerRender,
    vindicator: vindicatorRender,
    antiquary: antiquaryRender,
    luminary: luminaryRender
  } as const;