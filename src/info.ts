// Lost Ark API Response Types

// Endpoint: /characters/{characterName}/siblings
export interface CharacterSibling {
  ServerName: string;
  CharacterName: string;
  CharacterLevel: number;
  CharacterClassName: string;
  ItemAvgLevel: string;
  ItemMaxLevel: string;
}

// Endpoint: /armories/characters/{characterName}/profiles
export interface CharacterProfile {
  CharacterImage: string | null;
  ExpeditionLevel: number;
  PvpGradeName: string;
  TownLevel: number;
  TownName: string;
  Title: string | null;
  GuildMemberGrade: string | null;
  GuildName: string | null;
  UsingSkillPoint: number;
  TotalSkillPoint: number;
  Stats: Array<{
    Type: string;
    Value: string;
    Tooltip: string[];
  }>;
  Tendencies: Array<{
    Type: string;
    Point: number;
    MaxPoint: number;
  }>;
  ServerName: string;
  CharacterName: string;
  CharacterLevel: number;
  CharacterClassName: string;
  ItemAvgLevel: string;
  ItemMaxLevel: string;
  CombatPower: string;
}

// Endpoint: /armories/characters/{characterName}/equipment
export interface CharacterEquipment {
  Type: string;
  Name: string;
  Icon: string;
  Grade: string;
  Tooltip: string; // JSON string containing detailed info
}

// Endpoint: /armories/characters/{characterName}/avatars
export interface CharacterAvatar {
  Type: string;
  Name: string;
  Icon: string;
  Grade: string;
  IsSet: boolean;
  IsInner: boolean;
  Tooltip: string; // JSON string
}

// Endpoint: /armories/characters/{characterName}/combat-skills
export interface CharacterCombatSkill {
  Name: string;
  Icon: string;
  Level: number;
  Type: string;
  IsAwakening: boolean;
  Tripods: Array<{
    Tier: number;
    Slot: number;
    Name: string;
    Icon: string;
    Level: number;
    IsSelected: boolean;
    Tooltip: string;
  }>;
  Rune: {
    Name: string;
    Icon: string;
    Grade: string;
    Tooltip: string;
  } | null;
  Tooltip: string;
}

// Endpoint: /armories/characters/{characterName}/engravings
export interface CharacterEngravings {
  Engravings: Array<{
    Slot: number;
    Name: string;
    Icon: string;
    Tooltip: string;
  }> | null;
  Effects: Array<{
    Icon: string;
    Name: string;
    Description: string;
  }> | null;
  ArkPassiveEffects: Array<{
    Name: string;
    Description: string;
    Level: number;
    Grade: string;
    AbilityStoneLevel: number | null;
  }> | null;
}

// Endpoint: /armories/characters/{characterName}/cards
export interface CharacterCard {
  Slot: number;
  Name: string;
  Icon: string;
  AwakeCount: number;
  AwakeTotal: number;
  Grade: string;
  Tooltip: string;
}

export interface CharacterCardEffect {
  Index: number;
  CardSlots: number[];
  Items: Array<{
    Name: string;
    Description: string;
  }>;
}

export interface CharacterCards {
  Cards: CharacterCard[];
  Effects: CharacterCardEffect[];
}

// Endpoint: /armories/characters/{characterName}/arkpassive
export interface CharacterArkPassive {
  IsArkPassive: boolean;
  Points: Array<{
    Name: string;
    Value: number;
    Tooltip: string;
  }>;
  Effects: Array<{
    Name: string;
    Description: string;
    ToolTip: string;
  }>;
}

// Endpoint: /armories/characters/{characterName}/gems
export interface CharacterGem {
  GemSlot: number;
  Name: string;
  Icon: string;
  Level: number;
  Grade: string;
  Tooltip: string;
}
