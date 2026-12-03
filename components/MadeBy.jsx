import { StyleSheet, View } from "react-native";

import { useAppLang } from "@/lib/app-lang";
import { Text } from "@/lib/arabic-font";

// Beam brand colours (same teal/orange as the rest of the app)
const TEAL = "#005751";
const ORANGE = "#FC4A14";

/**
 * "Designed & developed by Virelix Solutions" credit, shown on the intro video
 * and the login/register screen only. A small orange dot between two hairlines,
 * a soft teal label, then the brand name in teal + orange. Pass `light` when it
 * sits over the intro video: it then gets a soft cream card so it stays readable.
 */
export default function MadeBy({ light = false, style }) {
  const { t, dir } = useAppLang();

  return (
    <View
      style={[styles.wrap, light && styles.card, style]}
      accessible
      accessibilityLabel={`${t("footerCreated")} Virelix Solutions`}
    >
      <View style={styles.ornament}>
        <View style={styles.hairline} />
        <View style={styles.dot} />
        <View style={styles.hairline} />
      </View>
      <Text style={[styles.label, dir.noSpacing]}>{t("footerCreated")}</Text>
      {/* the brand stays left-to-right in both languages */}
      <Text style={styles.brand}>
        <Text style={styles.brandMain}>Virelix</Text>
        <Text style={styles.brandSub}> Solutions</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: "auto",
    paddingVertical: 22,
    paddingHorizontal: 24,
  },
  card: {
    alignSelf: "center",
    marginBottom: 8,
    paddingVertical: 12,
    paddingHorizontal: 26,
    borderRadius: 22,
    backgroundColor: "rgba(255,249,244,0.9)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(252,74,20,0.18)",
    shadowColor: TEAL,
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  ornament: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  hairline: {
    width: 22,
    height: StyleSheet.hairlineWidth * 2,
    backgroundColor: "rgba(0,87,81,0.25)",
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: ORANGE,
    opacity: 0.85,
  },
  label: {
    color: "rgba(0,87,81,0.6)",
    fontSize: 11.5,
    fontWeight: "500",
    letterSpacing: 0.8,
    textAlign: "center",
    marginBottom: 3,
  },
  brand: {
    fontSize: 15.5,
    letterSpacing: 1.1,
    textAlign: "center",
    writingDirection: "ltr",
  },
  brandMain: {
    color: TEAL,
    fontWeight: "700",
  },
  brandSub: {
    color: ORANGE,
    fontWeight: "500",
  },
});
