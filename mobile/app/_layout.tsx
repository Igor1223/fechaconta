import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { ThemeProvider } from '../src/theme/ThemeProvider';
import { initializeDatabase } from '../src/db';
export default function RootLayout(){return <SQLiteProvider databaseName="fechaconta.db" onInit={initializeDatabase}><ThemeProvider><Stack screenOptions={{headerShown:false}} /></ThemeProvider></SQLiteProvider>;}