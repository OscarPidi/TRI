// TRI components — window.TRI
export interface ButtonProps { variant?: 'filled' | 'outline' | 'tonal'; size?: 'lg' | 'md' | 'sm'; arrows?: boolean; disabled?: boolean; type?: 'button' | 'submit'; onClick?: () => void; children: string; }
export interface InputProps { label: string; value?: string; defaultValue?: string; hint?: string; error?: boolean | string; focused?: boolean; autoFocus?: boolean; onChange?: (e: any) => void; }
export interface RadioProps { name: string; value?: string; checked?: boolean; defaultChecked?: boolean; onChange?: (e: any) => void; children: string; }
export interface CheckboxProps { checked?: boolean; defaultChecked?: boolean; onChange?: (e: any) => void; children: string; }
export interface StatusPillProps { status?: 'active' | 'inactive'; selected?: boolean; children: string; }
export interface FilterChipProps { pressed?: boolean; onClick?: () => void; children?: string; }
export interface ToastProps { tone?: 'success' | 'info' | 'error'; title: string; children?: string; actionLabel?: string; actionHref?: string; onAction?: () => void; dismissible?: boolean; onClose?: () => void; open?: boolean; closeLabel?: string; }
export interface EventCardProps { image?: string; imageAlt?: string; distance?: string; title: string; date?: string; place?: string; tags?: string[]; }
export interface SearchBarProps { placeholder?: string; value?: string; defaultValue?: string; onChange?: (e: any) => void; }
export interface NavItemProps { icon?: string; active?: boolean; onClick?: () => void; children: string; }
export interface BottomNavProps { items: { label: string; icon?: string; onClick?: () => void }[]; active?: string; defaultActive?: string; onChange?: (label: string) => void; label?: string; }
export interface NavListProps { items: { label: string; icon?: string; onClick?: () => void }[]; active?: string; defaultActive?: string; onChange?: (label: string) => void; label?: string; }
export interface AccordionCardProps { title: string; subtitle?: string; icon?: 'calendar' | 'clock' | 'pin' | 'bike' | 'run' | 'users' | 'list' | 'activity' | 'user' | 'home' | string; defaultOpen?: boolean; open?: boolean; onToggle?: (open: boolean) => void; disabled?: boolean; children?: any; }
