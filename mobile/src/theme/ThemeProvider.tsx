import React,{createContext,useContext,useMemo,useState} from 'react';
import {useColorScheme} from 'react-native';
import {darkColors,lightColors} from './colors';
type Mode='system'|'light'|'dark';
const Ctx=createContext<any>(null);
export function ThemeProvider({children}:{children:React.ReactNode}){const system=useColorScheme();const [mode,setMode]=useState<Mode>('system');const colors=useMemo(()=>((mode==='system'?system:mode)==='dark'?darkColors:lightColors),[mode,system]);return <Ctx.Provider value={{colors,mode,setMode}}>{children}</Ctx.Provider>;}
export function useTheme(){const v=useContext(Ctx);if(!v)throw new Error('ThemeProvider ausente');return v;}