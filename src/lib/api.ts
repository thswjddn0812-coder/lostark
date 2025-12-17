
import axios from 'axios';
import { 
  CharacterSibling, 
  CharacterProfile, 
  CharacterEquipment, 
  CharacterAvatar, 
  CharacterCombatSkill, 
  CharacterEngravings,
  CharacterCards,
  CharacterArkPassive,
  CharacterGem
} from '@/src/info';

const API_KEY = process.env.API_KEY;
const BASE_URL = 'https://developer-lostark.game.onstove.com';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    accept: 'application/json',
    authorization: `bearer ${API_KEY}`,
  },
});

export const lostArkApi = {
  getSiblings: async (characterName: string): Promise<CharacterSibling[] | null> => {
    try {
      const response = await api.get(`/characters/${encodeURIComponent(characterName)}/siblings`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch siblings:', error);
      return null;
    }
  },

  getProfile: async (characterName: string): Promise<CharacterProfile | null> => {
    try {
      const response = await api.get(`/armories/characters/${encodeURIComponent(characterName)}/profiles`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch profile:', error);
      return null;
    }
  },

  getEquipment: async (characterName: string): Promise<CharacterEquipment[] | null> => {
    try {
      const response = await api.get(`/armories/characters/${encodeURIComponent(characterName)}/equipment`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch equipment:', error);
      return null;
    }
  },

  getAvatars: async (characterName: string): Promise<CharacterAvatar[] | null> => {
    try {
      const response = await api.get(`/armories/characters/${encodeURIComponent(characterName)}/avatars`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch avatars:', error);
      return null;
    }
  },

  getCombatSkills: async (characterName: string): Promise<CharacterCombatSkill[] | null> => {
    try {
      const response = await api.get(`/armories/characters/${encodeURIComponent(characterName)}/combat-skills`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch combat skills:', error);
      return null;
    }
  },

  getEngravings: async (characterName: string): Promise<CharacterEngravings | null> => {
    try {
      const response = await api.get(`/armories/characters/${encodeURIComponent(characterName)}/engravings`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch engravings:', error);
      return null;
    }
  },

  getCards: async (characterName: string): Promise<CharacterCards | null> => {
    try {
      const response = await api.get(`/armories/characters/${encodeURIComponent(characterName)}/cards`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch cards:', error);
      return null;
    }
  },

  getArkPassive: async (characterName: string): Promise<CharacterArkPassive | null> => {
    try {
      const response = await api.get(`/armories/characters/${encodeURIComponent(characterName)}/arkpassive`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch ark passive:', error);
      return null;
    }
  },

  getGems: async (characterName: string): Promise<CharacterGem[] | null> => {
    try {
      const response = await api.get(`/armories/characters/${encodeURIComponent(characterName)}/gems`);
      // Ensure response is array
      if (!Array.isArray(response.data)) {
         console.warn('Gems response is not an array:', response.data);
         return null;
      }
      return response.data; 
    } catch (error) {
      console.error('Failed to fetch gems:', error);
      return null;
    }
  }
};
