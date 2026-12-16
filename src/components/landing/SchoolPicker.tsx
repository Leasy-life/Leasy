import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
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
import { SCHOOL_GROUPS } from "@/lib/schools";

// A searchable dropdown of schools, grouped by system.
export function SchoolPicker({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (school: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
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
          <span className={cn("truncate", !value && "text-muted-foreground")}>
            {value || "Search for your school"}
          </span>
          <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[--radix-popover-trigger-width] min-w-[260px] p-0"
        align="start"
      >
        <Command>
          <CommandInput placeholder="Type a school name..." />
          <CommandList className="max-h-72">
            <CommandEmpty>No match. Pick "Other / not listed".</CommandEmpty>
            {SCHOOL_GROUPS.map((group) => (
              <CommandGroup key={group.label} heading={group.label}>
                {group.schools.map((school) => (
                  <CommandItem
                    key={school}
                    value={school}
                    onSelect={() => {
                      onChange(school);
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === school ? "opacity-100" : "opacity-0",
                      )}
                    />
                    {school}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
