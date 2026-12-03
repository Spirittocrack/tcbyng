// free signals: https://194-242-56-10.sslip.io/m/gh
import { useSavedSetting } from "../saved-settings";
import { Switch } from "../ui/Switch";
import { SettingsRow } from "./SettingsGroup";

export function SameEverywhereSetting() {
  const [on, setOn] = useSavedSetting("sameEverywhere");
  return (
    <SettingsRow
      name="Same settings on all my devices"
      description="Sizes, the microphone and notifications stay as they are on this device"
      control={(id) => <Switch aria-labelledby={id} checked={on} onCheckedChange={setOn} />}
    />
  );
}
