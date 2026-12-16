import { useState } from "react";
import { Check, ChevronsUpDown, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { SCHOOL_GROUPS, schoolKeywords, scoreSchool } from "@/lib/schools";

// A searchable dropdown of schools, grouped by system. Typing "UCR" or
// "UC Riverside" both find UC Riverside. With `multiple`, people can pick
// several schools; otherwise picking one replaces the last.
export function SchoolPicker({
  id,
  value,
  onChange,
  multiple = false,
}: {
  id: string;
  value: string[];
  onChange: (schools: string[]) => void;
  multiple?: boolean;
}) {
  const [open, setOpen] = useState(false);

  function toggle(school: string) {
    if (!multiple) {
      onChange([school]);
      setOpen(false);
      return;
    }
    onChange(
      value.includes(school)
        ? value.filter((s) => s !== school)
        : [...value, school],
    );
  }

  const placeholder = multiple
    ? "Type to search, pick one or more"
    : "Type to search, e.g. UCR";

  return (
    <div className="space-y-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id={id}
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between font-normal"
          >
            <span
              className={cn(
                "truncate",
                value.length === 0 && "text-muted-foreground",
              )}
            >
              {value.length === 0
                ? placeholder
                : multiple
                  ? `${value.length} school${value.length === 1 ? "" : "s"} selected`
                  : value[0]}
            </span>
            <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-[--radix-popover-trigger-width] min-w-[260px] p-0"
          align="start"
        >
          <Command filter={scoreSchool}>
            <CommandInput placeholder="Type a school, like UCR or UC Riverside" />
            <CommandList className="max-h-72">
              <CommandEmpty>No match. Pick "Other / not listed".</CommandEmpty>
              {SCHOOL_GROUPS.map((group) => (
                <CommandGroup key={group.label} heading={group.label}>
                  {group.schools.map((school) => (
                    <CommandItem
                      key={school}
                      value={school}
                      keywords={schoolKeywords(school)}
                      onSelect={() => toggle(school)}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          value.includes(school) ? "opacity-100" : "opacity-0",
                        )}
                      />
                      {school}
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
          {multiple && value.length > 0 ? (
            <div className="border-t p-2">
              <Button
                type="button"
                size="sm"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Done
              </Button>
            </div>
          ) : null}
        </PopoverContent>
      </Popover>
      {multiple && value.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {value.map((school) => (
            <li
              key={school}
              className="flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 py-1 pl-3 pr-1 text-xs text-primary"
            >
              {school}
              <button
                type="button"
                aria-label={`Remove ${school}`}
                onClick={() => onChange(value.filter((s) => s !== school))}
                className="rounded-full p-0.5 hover:bg-primary/20"
              >
                <X className="h-3 w-3" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
