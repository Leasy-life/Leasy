import { ChevronDown, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PREFERENCE_AREAS, preferenceKey, togglePreferenceSelection, type PreferenceKey } from "@/lib/browse-preferences";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  PROPERTY_TYPES,
  SCHOOLS,
  type PropertyType,
} from "@/lib/listings";
import { cn } from "@/lib/utils";

export const PRICE_MIN = 200;
export const PRICE_MAX = 3000;

export type BrowseFilters = {
  school: string;
  types: PropertyType[];
  priceRange: [number, number];
  groupSize: string;
  dealbreakers: PreferenceKey[];
  optional: PreferenceKey[];
};

export const DEFAULT_BROWSE_FILTERS: BrowseFilters = {
  school: "All Schools",
  types: [],
  priceRange: [PRICE_MIN, PRICE_MAX],
  groupSize: "any",
  dealbreakers: [],
  optional: [],
};

export const GROUP_SIZE_OPTIONS = [
  { value: "any", label: "Group Size" },
  { value: "1", label: "1 person (Individual)" },
  { value: "2", label: "2 people" },
  { value: "3", label: "3 people" },
  { value: "4", label: "4 people" },
  { value: "5", label: "5+ people" },
];

type SavedGroup = { id: string; name: string; size: number };

type Props = {
  value: BrowseFilters;
  onChange: (next: BrowseFilters) => void;
  savedGroups: SavedGroup[];
  activeCount: number;
};

function DropTrigger({
  label,
  summary,
  active,
}: {
  label: string;
  summary: string;
  active: boolean;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      aria-label={label}
      className={cn(
        "flex h-11 w-full min-w-[9.5rem] items-center justify-between gap-2 rounded-xl border bg-card px-3.5 text-sm transition-colors hover:border-primary/50",
        active && "border-primary",
      )}
    >
      <span className="truncate">{summary}</span>
      <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
    </Button>
  );
}

export function FilterBoard({ value, onChange, savedGroups, activeCount }: Props) {
  const toggleType = (type: PropertyType) =>
    onChange({
      ...value,
      types: value.types.includes(type)
        ? value.types.filter((t) => t !== type)
        : [...value.types, type],
    });

  const togglePreference = (kind: "dealbreakers" | "optional", key: PreferenceKey) =>
    onChange({ ...value, ...togglePreferenceSelection(value, kind, key) });
  const preferenceCount = value.dealbreakers.length + value.optional.length;

  const priceActive =
    value.priceRange[0] !== PRICE_MIN || value.priceRange[1] !== PRICE_MAX;

  return (
    <div className="rounded-2xl border bg-surface p-3 shadow-soft">
      <div className="flex flex-wrap items-center gap-2">
        {/* School */}
        <Select value={value.school} onValueChange={(school) => onChange({ ...value, school })}>
          <SelectTrigger
            className={cn(
              "h-11 w-full min-w-[11rem] flex-1 rounded-xl bg-card sm:w-auto",
              value.school !== "All Schools" && "border-primary",
            )}
            aria-label="School"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="max-h-72">
            <SelectItem value="All Schools">All Schools</SelectItem>
            {SCHOOLS.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Type */}
        <Popover>
          <PopoverTrigger asChild>
            <div className="w-full flex-1 sm:w-auto">
              <DropTrigger
                label="Type of room"
                active={value.types.length > 0}
                summary={
                  value.types.length === 0
                    ? "Type of room"
                    : value.types.length === 1
                       ? (value.types[0] ?? "Type of room")
                      : `${value.types.length} types`
                }
              />
            </div>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-56 p-2">
            {PROPERTY_TYPES.map((type) => (
              <label
                key={type}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm hover:bg-muted"
              >
                <Checkbox
                  checked={value.types.includes(type)}
                  onCheckedChange={() => toggleType(type)}
                  className="data-[state=checked]:border-primary data-[state=checked]:bg-primary"
                />
                {type}
              </label>
            ))}
          </PopoverContent>
        </Popover>

        {/* Rent */}
        <Popover>
          <PopoverTrigger asChild>
            <div className="w-full flex-1 sm:w-auto">
              <DropTrigger
                label="Rent per person range"
                active={priceActive}
                summary={
                  priceActive
                    ? `$${value.priceRange[0].toLocaleString()} – $${value.priceRange[1].toLocaleString()}/person`
                    : "Rent per person"
                }
              />
            </div>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-72 p-4">
            <div className="text-sm font-semibold">
              ${value.priceRange[0].toLocaleString()} – ${value.priceRange[1].toLocaleString()}
            </div>
            <Slider
              className="mt-4"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={50}
              value={value.priceRange}
              onValueChange={(v) =>
                onChange({ ...value, priceRange: [v[0], v[1]] as [number, number] })
              }
              aria-label="Monthly rent range"
            />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>${PRICE_MIN}</span>
              <span>${PRICE_MAX.toLocaleString()}+</span>
            </div>
          </PopoverContent>
        </Popover>

        {/* Group size */}
        <Select
          value={value.groupSize}
          onValueChange={(groupSize) => onChange({ ...value, groupSize })}
        >
          <SelectTrigger
            className={cn(
              "h-11 w-full min-w-[10rem] flex-1 rounded-xl bg-card sm:w-auto",
              value.groupSize !== "any" && "border-primary",
            )}
            aria-label="Group size"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {savedGroups.length > 0 && (
              <SelectGroup>
                <SelectLabel>My saved groups</SelectLabel>
                {savedGroups.map((g) => (
                  <SelectItem key={g.id} value={`group:${g.id}`}>
                    {g.name} · {g.size} {g.size === 1 ? "person" : "people"}
                  </SelectItem>
                ))}
              </SelectGroup>
            )}
             {GROUP_SIZE_OPTIONS.map((o) => (
               <SelectItem key={o.value} value={o.value}>
                 {o.label}
               </SelectItem>
             ))}
          </SelectContent>
        </Select>

        {/* Preferences */}
        <Popover>
          <PopoverTrigger asChild>
            <div className="w-full flex-1 sm:w-auto">
              <DropTrigger
                label="Preferences"
                 active={preferenceCount > 0}
                summary={
                   preferenceCount === 0
                    ? "Preferences"
                     : `${preferenceCount} selected`
                }
              />
            </div>
          </PopoverTrigger>
           <PopoverContent align="start" className="w-80 max-w-[calc(100vw-2rem)] p-2">
             <Accordion type="multiple" className="max-h-[min(28rem,65vh)] overflow-y-auto overscroll-contain">
               {([{ key: "dealbreakers", label: "Dealbreaker" }, { key: "optional", label: "Optional" }] as const).map(({ key, label }) => (
                 <AccordionItem key={key} value={key}>
                   <AccordionTrigger className="px-2.5 py-3 hover:no-underline">
                     <span>{label}{value[key].length > 0 && <span className="ml-2 text-primary">({value[key].length})</span>}</span>
                   </AccordionTrigger>
                   <AccordionContent className="px-1">
                     {PREFERENCE_AREAS.map(({ area, options }) => (
                       <fieldset key={area} className="mb-3 min-w-0 last:mb-0">
                         <legend className="px-2 text-xs font-semibold text-muted-foreground">{area}</legend>
                         {options.map((option) => {
                           const id = preferenceKey(area, option);
                           return (
                             <label key={id} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-muted">
                               <Checkbox
                                 checked={value[key].includes(id)}
                                 onCheckedChange={() => togglePreference(key, id)}
                                 aria-label={`${label}: ${area}: ${option}`}
                                 className="shrink-0 data-[state=checked]:border-primary data-[state=checked]:bg-primary"
                               />
                               <span className="min-w-0 leading-tight">{option}</span>
                             </label>
                           );
                         })}
                       </fieldset>
                     ))}
                   </AccordionContent>
                 </AccordionItem>
               ))}
             </Accordion>
          </PopoverContent>
        </Popover>

        <Button
          variant="ghost"
          className="h-11 shrink-0 rounded-xl"
          onClick={() => onChange(DEFAULT_BROWSE_FILTERS)}
          disabled={activeCount === 0}
        >
          <X className="h-4 w-4" />
          Clear
          {activeCount > 0 && (
            <span className="ml-1 rounded-full bg-primary px-1.5 text-xs text-primary-foreground">
              {activeCount}
            </span>
          )}
        </Button>
      </div>
    </div>
  );
}
