import { Check, ChevronDown, Search, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PROPERTY_TYPES, ROOM_TYPES, SCHOOLS, type PropertyType, type RoomType } from "@/lib/listings";
import { cn } from "@/lib/utils";

export type Filters = {
  school: string;
  propertyType: PropertyType | "Any";
  priceRange: [number, number];
  groupSize: number;
  roomTypes: RoomType[];
};

type Props = {
  value: Filters;
  onChange: (next: Filters) => void;
  resultCount: number;
};

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("px-5 py-3", className)}>
      <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="mt-1">{children}</div>
    </div>
  );
}

export function FilterPanel({ value, onChange, resultCount }: Props) {
  const toggleType = (type: RoomType) => {
    const has = value.roomTypes.includes(type);
    onChange({
      ...value,
      roomTypes: has ? value.roomTypes.filter((t) => t !== type) : [...value.roomTypes, type],
    });
  };

  return (
    <div className="rounded-3xl border bg-card shadow-soft">
      <div className="grid grid-cols-1 divide-y md:grid-cols-[1.1fr_0.9fr_1.3fr_0.8fr_1.1fr_auto] md:divide-x md:divide-y-0">
        <Field label="School">
          <Select value={value.school} onValueChange={(school) => onChange({ ...value, school })}>
            <SelectTrigger className="h-8 border-0 bg-transparent px-0 text-base font-medium shadow-none focus:ring-0">
              <SelectValue placeholder="Pick your school" />
            </SelectTrigger>
            <SelectContent>
              {SCHOOLS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field label="Property">
          <Select
            value={value.propertyType}
            onValueChange={(v) => onChange({ ...value, propertyType: v as Filters["propertyType"] })}
          >
            <SelectTrigger className="h-8 border-0 bg-transparent px-0 text-base font-medium shadow-none focus:ring-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Any">Any type</SelectItem>
              {PROPERTY_TYPES.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field label="Monthly budget">
          <div className="pt-1">
            <div className="text-base font-medium">
              ${value.priceRange[0]} – ${value.priceRange[1]}
            </div>
            <Slider
              className="mt-2"
              min={500}
              max={4000}
              step={50}
              value={value.priceRange}
              onValueChange={(v) => onChange({ ...value, priceRange: [v[0], v[1]] as [number, number] })}
            />
          </div>
        </Field>

        <Field label="Group size">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-full border"
              onClick={() => onChange({ ...value, groupSize: Math.max(1, value.groupSize - 1) })}
              aria-label="Decrease group size"
            >
              –
            </Button>
            <span className="w-4 text-center text-base font-medium">{value.groupSize}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-full border"
              onClick={() => onChange({ ...value, groupSize: Math.min(8, value.groupSize + 1) })}
              aria-label="Increase group size"
            >
              +
            </Button>
          </div>
        </Field>

        <Field label="Room type">
          <Popover>
            <PopoverTrigger asChild>
              <button className="flex w-full items-center justify-between gap-2 text-left text-base font-medium">
                <span className="truncate">
                  {value.roomTypes.length === 0
                    ? "Any room"
                    : `${value.roomTypes.length} selected`}
                </span>
                <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
              </button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-64 p-2">
              {ROOM_TYPES.map((type) => {
                const active = value.roomTypes.includes(type);
                return (
                  <button
                    key={type}
                    onClick={() => toggleType(type)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-muted"
                  >
                    {type}
                    {active && <Check className="h-4 w-4 text-primary" />}
                  </button>
                );
              })}
            </PopoverContent>
          </Popover>
        </Field>

        <div className="flex items-center justify-between gap-3 px-5 py-3">
          <span className="text-sm text-muted-foreground md:hidden">{resultCount} homes</span>
          <Button size="lg" className="rounded-full">
            <Search className="h-4 w-4" />
            Search
          </Button>
        </div>
      </div>
    </div>
  );
}
