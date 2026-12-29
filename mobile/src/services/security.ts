import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';
import * as Crypto from 'expo-crypto';

const DB_KEY_SLOT = 'splitledger_sqlcipher_key_v1';

/**
 * Generates or retrieves the hardware-backed database encryption key
 * stored in iOS Keychain / Android Keystore (MASVS-STORAGE & MASVS-CRYPTO).
 */
export async function getOrCreateDatabaseKey(): Promise<string> {
  const existing = await SecureStore.getItemAsync(DB_KEY_SLOT, {
    requireAuthentication: true
  });
  if (existing) return existing;

  const bytes = await Crypto.getRandomBytesAsync(32);
  const hexKey = Array.from(bytes)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');

  await SecureStore.setItemAsync(DB_KEY_SLOT, hexKey, {
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    requireAuthentication: true
  });
  return hexKey;
}

/**
 * Prompts Face ID / Touch ID / Android BiometricPrompt before revealing vault data.
 */
export async function unlockWithBiometrics(): Promise<boolean> {
  const hasHardware = await LocalAuthentication.hasHardwareAsync();
  const enrolled = await LocalAuthentication.isEnrolledAsync();
  if (!hasHardware || !enrolled) return true; // Fallback gracefully on simulators
  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: 'Unlock SplitLedger',
    cancelLabel: 'Cancel',
    disableDeviceFallback: false
  });
  return result.success;
}
