import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  BarChart3,
  Eye,
  EyeOff,
  LayoutGrid,
  Layers,
  SlidersHorizontal,
  Sparkles,
  ThumbsDown,
  ThumbsUp
} from 'lucide-react-native';
import { CURRENCY_SYMBOLS, CurrencyCode, InsightPref } from './src/state/types';

type Tab = 'overview' | 'funds' | 'insights' | 'reports' | 'settings';

export default function App() {
  const [tab, setTab] = useState<Tab>('overview');
  const [baseCurrency] = useState<CurrencyCode>('INR');
  const [privacyBlur, setPrivacyBlur] = useState(false);
  const [includeReno, setIncludeReno] = useState(false);
  const [includeEdu, setIncludeEdu] = useState(false);
  const [insightPrefs, setInsightPrefs] = useState<Record<string, InsightPref>>({});

  const sym = CURRENCY_SYMBOLS[baseCurrency];
  const mask = (n: number) => (privacyBlur ? '••••••' : `${sym}${n.toLocaleString('en-IN')}`);

  const monthlyCore = 44971;
  const renoTotal = 165300;
  const eduTotal = 55750;
  const monthlyDisplayed = useMemo(
    () => monthlyCore + (includeReno ? renoTotal : 0) + (includeEdu ? eduTotal : 0),
    [includeReno, includeEdu]
  );

  const togglePref = (key: string, val: InsightPref) => {
    setInsightPrefs(prev => {
      const next = { ...prev };
      if (next[key] === val) delete next[key];
      else next[key] = val;
      return next;
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Slim Header */}
      <View style={styles.header}>
        <Text style={styles.brand}>SplitLedger</Text>
        <View style={styles.offlinePill}>
          <Text style={styles.offlineText}>● Offline</Text>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.body}>
        {tab === 'overview' && (
          <View style={styles.flex1}>
            {/* Option 3 One-Glance KPI & Roll-In Ribbon */}
            <View style={styles.ribbon}>
              <View>
                <Text style={styles.ribbonLabel}>MONTHLY</Text>
                <Text style={styles.ribbonVal}>{mask(monthlyDisplayed)}</Text>
              </View>
              <View>
                <Text style={styles.ribbonLabel}>FUNDS</Text>
                <Text style={[styles.ribbonVal, { color: '#34d399' }]}>{mask(renoTotal + eduTotal)}</Text>
              </View>
              <TouchableOpacity
                style={styles.eyeBtn}
                onPress={() => setPrivacyBlur(v => !v)}
                accessibilityLabel="Toggle privacy blur"
              >
                {privacyBlur ? <EyeOff color="#fff" size={16} /> : <Eye color="#fff" size={16} />}
              </TouchableOpacity>
            </View>

            <View style={styles.toggleRow}>
              <TouchableOpacity
                onPress={() => setIncludeReno(v => !v)}
                style={[styles.togglePill, includeReno && styles.togglePillOn]}
              >
                <Text style={styles.toggleText}>Home Reno {includeReno ? 'IN' : 'OUT'}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setIncludeEdu(v => !v)}
                style={[styles.togglePill, includeEdu && styles.togglePillOn]}
              >
                <Text style={styles.toggleText}>Education {includeEdu ? 'IN' : 'OUT'}</Text>
              </TouchableOpacity>
            </View>

            {/* Horizontal Snap-Scroll Chart Tiles */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              snapToInterval={292}
              decelerationRate="fast"
              style={styles.carousel}
            >
              <View style={styles.tile}>
                <Text style={styles.tileTitle}>Regular Categories</Text>
                <Text style={styles.tileSub}>Groceries · Utilities · Dining · Travel FX</Text>
              </View>
              <View style={styles.tile}>
                <Text style={styles.tileTitle}>Bucket Split</Text>
                <Text style={styles.tileSub}>Regular vs Home Reno vs Education</Text>
              </View>
              <View style={styles.tile}>
                <Text style={styles.tileTitle}>Fund Sub-Categories</Text>
                <Text style={styles.tileSub}>Tile &amp; Flooring · Furniture · Tuition</Text>
              </View>
              <View style={styles.tile}>
                <Text style={styles.tileTitle}>3-Month Trend</Text>
                <Text style={styles.tileSub}>Oct–Dec outflow &amp; MoM delta</Text>
              </View>
            </ScrollView>

            {/* Recent Expenses (Internal Scroll) */}
            <View style={styles.cardFlex}>
              <Text style={styles.cardTitle}>Recent Expenses</Text>
              <ScrollView>
                {[
                  ['Blinkit Groceries', 'Groceries', 3420],
                  ['BESCOM Electricity', 'Utilities', 4890],
                  ['Changi Duty Free (S$180)', 'Travel FX', 11322],
                  ['Myntra Apparel', 'Shopping', 5499]
                ].map(([m, c, amt]) => (
                  <View key={String(m)} style={styles.txRow}>
                    <View>
                      <Text style={styles.txMerchant}>{m}</Text>
                      <Text style={styles.txCat}>{c}</Text>
                    </View>
                    <Text style={styles.txAmt}>{mask(Number(amt))}</Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          </View>
        )}

        {tab === 'funds' && (
          <ScrollView>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Home Renovation — Assetz Marq 3</Text>
              <Text style={styles.tileSub}>{mask(renoTotal)} spent · Budget {mask(850000)}</Text>
              <Text style={[styles.txCat, { marginTop: 8 }]}>Furniture · Tile &amp; Flooring · Laminates · Labor</Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Child Education</Text>
              <Text style={styles.tileSub}>{mask(eduTotal)} spent · Budget {mask(240000)}</Text>
              <Text style={[styles.txCat, { marginTop: 8 }]}>Tuition · School Bus · Books · Coaching</Text>
            </View>
          </ScrollView>
        )}

        {tab === 'insights' && (
          <ScrollView>
            <Text style={styles.cardTitle}>Unwanted Spend Check</Text>
            <Text style={styles.tileSub}>👍 Analysis correct (keep) · 👎 Wrong (never flag again)</Text>
            {['Third Wave Coffee', 'Myntra Apparel', 'Toit Indiranagar']
              .filter(item => insightPrefs[item] !== 'dislike')
              .map(item => (
                <View key={item} style={[styles.txRow, styles.card, { marginTop: 8 }]}>
                  <Text style={styles.txMerchant}>
                    {item} {insightPrefs[item] === 'like' ? '👍' : ''}
                  </Text>
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    <TouchableOpacity onPress={() => togglePref(item, 'like')} style={styles.iconBtn}>
                      <ThumbsUp size={15} color="#059669" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => togglePref(item, 'dislike')} style={styles.iconBtn}>
                      <ThumbsDown size={15} color="#e11d48" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
          </ScrollView>
        )}

        {tab === 'reports' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Reports &amp; Date Filters</Text>
            <Text style={styles.tileSub}>Today · 7D · 30D · This Month · Quarter · Year · Custom Range + CSV Export</Text>
          </View>
        )}

        {tab === 'settings' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Settings, Sync &amp; Security</Text>
            <Text style={styles.tileSub}>Base Currency ({baseCurrency}) · Auto-Detect (One-time permission) · AES-256-GCM Encrypted Vault · Biometric Lock</Text>
          </View>
        )}
      </View>

      {/* Floating Liquid Glass Icon-Only Dock */}
      <View style={styles.dockWrap}>
        <View style={styles.dock}>
          {(
            [
              ['overview', LayoutGrid, 'Overview'],
              ['funds', Layers, 'Funds'],
              ['insights', Sparkles, 'Insights'],
              ['reports', BarChart3, 'Reports'],
              ['settings', SlidersHorizontal, 'Settings']
            ] as const
          ).map(([id, Icon, label]) => {
            const active = tab === id;
            return (
              <TouchableOpacity
                key={id}
                onPress={() => setTab(id)}
                accessibilityLabel={label}
                style={[styles.dockBtn, active && styles.dockBtnActive]}
              >
                <Icon size={18} color={active ? '#fff' : '#334155'} />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  flex1: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 10 },
  brand: { fontSize: 17, fontWeight: '700', color: '#0f172a' },
  offlinePill: { backgroundColor: '#ecfdf5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99 },
  offlineText: { color: '#047857', fontSize: 11, fontWeight: '600' },
  body: { flex: 1, paddingHorizontal: 14, paddingBottom: 82 },
  ribbon: { backgroundColor: '#0f172a', borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  ribbonLabel: { color: '#94a3b8', fontSize: 10, fontWeight: '700' },
  ribbonVal: { color: '#fff', fontSize: 18, fontWeight: '700', marginTop: 2 },
  eyeBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(255,255,255,0.14)', alignItems: 'center', justifyContent: 'center' },
  toggleRow: { flexDirection: 'row', gap: 8, marginTop: 10 },
  togglePill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 99, backgroundColor: '#fff', borderWidth: 1, borderColor: '#cbd5e1' },
  togglePillOn: { backgroundColor: '#d1fae5', borderColor: '#10b981' },
  toggleText: { fontSize: 11, fontWeight: '600', color: '#0f172a' },
  carousel: { maxHeight: 130, marginTop: 12, marginBottom: 12 },
  tile: { width: 280, height: 118, backgroundColor: '#fff', borderRadius: 16, padding: 14, marginRight: 12, borderWidth: 1, borderColor: '#e2e8f0', justifyContent: 'center' },
  tileTitle: { fontSize: 14, fontWeight: '700', color: '#0f172a' },
  tileSub: { fontSize: 12, color: '#64748b', marginTop: 4 },
  cardFlex: { flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: '#e2e8f0' },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#e2e8f0' },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#0f172a', marginBottom: 6 },
  txRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#e2e8f0' },
  txMerchant: { fontSize: 13, fontWeight: '600', color: '#0f172a' },
  txCat: { fontSize: 11, color: '#64748b' },
  txAmt: { fontSize: 13, fontWeight: '700', color: '#0f172a' },
  iconBtn: { padding: 6, borderRadius: 8, backgroundColor: '#f8fafc', borderWidth: 1, borderColor: '#e2e8f0' },
  dockWrap: { position: 'absolute', bottom: 18, left: 0, right: 0, alignItems: 'center' },
  dock: { flexDirection: 'row', gap: 6, padding: 6, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.88)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.95)', shadowColor: '#0f172a', shadowOpacity: 0.16, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 8 },
  dockBtn: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  dockBtnActive: { backgroundColor: '#0f172a' }
});
