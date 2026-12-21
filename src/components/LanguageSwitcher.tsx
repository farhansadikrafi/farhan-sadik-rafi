import { Check, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { availableLanguages, useLanguage, type LanguageCode } from "@/lib/language";

interface LanguageSwitcherProps {
  mobile?: boolean;
}

export function LanguageSwitcher({ mobile = false }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();
  const current = availableLanguages.find((item) => item.code === language) ?? availableLanguages[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          aria-label={`${t("language.label")}: ${current.label}`}
          className={mobile
            ? "w-full justify-start gap-3 rounded-lg px-4 py-3 text-sm font-medium text-white/90 hover:bg-white/10 hover:text-white"
            : "h-10 gap-2 rounded-lg px-3 text-sm font-medium text-white/90 hover:bg-white/10 hover:text-white"
          }
        >
          <Languages aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span>{mobile ? t("language.label") : current.shortLabel}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={mobile ? "start" : "end"} sideOffset={8} className="min-w-48">
        <DropdownMenuLabel>{t("language.label")}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          value={language}
          onValueChange={(value) => setLanguage(value as LanguageCode)}
        >
          {availableLanguages.map((item) => (
            <DropdownMenuRadioItem key={item.code} value={item.code} className="gap-2">
              <span>{item.label}</span>
              {language === item.code && <Check aria-hidden="true" className="ml-auto h-4 w-4 text-primary" />}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}