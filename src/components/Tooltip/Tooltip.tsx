import { tooltipAnimations } from '@/libs/animations/tooltipAnimations';
import { hoverAnimations } from '@/libs/animations/hoverAnimation';
import { cn } from '@/libs/utils';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import type { VariantProps } from "class-variance-authority";
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';

const tooltipVariants = cva(
    `absolute z-50 whitespace-nowrap rounded-md text-xs font-medium shadow-md pointer-events-none`,
    {
        variants: {
            variant: {
                default: "bg-slate-800 text-white",
                primary: "bg-indigo-600 text-white",
                dark: "bg-gray-900 text-white",
                light: "bg-gray-50 text-gray-700 border border-gray-300",
            },
            position: {
                top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
                right: "left-full top-1/2 -translate-y-1/2 ml-2",
                bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
                left: "right-full top-1/2 -translate-y-1/2 mr-2",
            },
            size: {
                sm: "px-2 py-1 text-[11px]",
                default: "px-2.5 py-1.5 text-xs",
                lg: "px-3.5 py-2 text-sm",
            },
        },
        defaultVariants: {
            variant: "default",
            position: "top",
            size: "default",
        },
    },
);

interface TooltipProps
    extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof tooltipVariants> {
    content: string;
    asChild?: boolean;
    animation?: keyof typeof tooltipAnimations;
    hoverAnimation?: keyof typeof hoverAnimations;
    delay?: number;
    disabled?: boolean;
}

const Tooltip = ({
    children,
    content,
    variant,
    position,
    size,
    // delay
    delay = 200,
    disabled = false,
    animation = "fadeIn",
    hoverAnimation = "none",

    className,
    ...props
}: TooltipProps) => {

    const [open, setOpen] = useState(false);
     const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const triggerRef = useRef<HTMLDivElement | null>(null);
        const tooltipRef = useRef<HTMLSpanElement | null>(null);

    useEffect(() => {
        const el = tooltipRef.current;
        if (!open || !el || !animation) return;
        tooltipAnimations[animation]?.(el);
    }, [open, animation]);

    const show = () => {
        if (disabled) return;

        if (hoverAnimation !== "none" && triggerRef.current) {
            hoverAnimations[hoverAnimation]?.(triggerRef.current);
        }

        timeoutRef.current = setTimeout(() => setOpen(true), delay);
    };

    const hide = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        if (hoverAnimation !== "none" && triggerRef.current) {
                gsap.to(triggerRef.current, {
                    scale: 1,
                    rotation: 0,
                    y: 0,
                    duration: 0.3,
                });
            }

        setOpen(false);

    };

    useEffect(() => () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
    }, []);



    return (
        <div

            ref={triggerRef}
            className="relative inline-flex"
            onMouseEnter={show}
            onMouseLeave={hide}
            onFocus={show}
            onBlur={hide}
            {...props}
        >
            {children}

            {
                open && (
                        <span ref={tooltipRef} className={cn(tooltipVariants({ variant, position, size }), className)}>
                            {content}
                    </span>
                )}
        </div>
    )
}

export { Tooltip, tooltipVariants }


// 
// export default Tooltip 