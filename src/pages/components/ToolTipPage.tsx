import React from 'react'
import { Tooltip } from "@/components/Tooltip/Tooltip"
import ComponentDemo from '../ComponentsDemo';
import { Button } from '@/components';
import PropsTable from '@/components/Personal/PropsTable';

const TooltipPage = () => {
    const positionsCode = `import { Tooltip } from "@/components/Tooltip/Tooltip";
            <Tooltip content="Top Tooltip" position="top">
                <Button>Top</Button>
            </Tooltip>
            
            <Tooltip content="Left Tooltip" position="left">
                <Button>Left</Button>
            </Tooltip>
            <Tooltip content="Bottom Tooltip" position="bottom">
                <Button>Bottom</Button>
            </Tooltip>
            <Tooltip content="Right Tooltip" position="right">
                <Button>Right</Button>
            </Tooltip>`
    ;

    const variantsCode = `import { Tooltip } from "@/components/Tooltip/Tooltip";
        <Tooltip content="Default Varient of tooltip" variant="default" position="top">
            <Button variant="primary">Default</Button>
        </Tooltip>

            <Tooltip content="Dark Varient of tooltip" variant="dark" position="top">
                <Button variant="secondary">Dark</Button>
            </Tooltip>
        <Tooltip content="Primary Varient of tooltip" variant="primary" position="top">
            <Button variant="outline">Primary</Button>
          </Tooltip>
        
        <Tooltip content="Light Varient of tooltip" variant="light" position="top">
              <Button variant="ghost">Light</Button>
        </Tooltip>`
        ;

    const animationsCode = `import { Tooltip } from "@/components/Tooltip/Tooltip";
            <Tooltip content="Fade in" animation="fadeIn">
                <Button variant="primary">Fade In</Button>
            </Tooltip>

        <Tooltip content="Scale in" animation="scaleIn">
            <Button variant="secondary">Scale In</Button>
        </Tooltip>

            <Tooltip content="Slide up" animation="slideUp">
                <Button variant="outline">Slide Up</Button>
            </Tooltip>

        <Tooltip content="Slide down" animation="slideDown">
            <Button variant="ghost">Slide Down</Button>
        </Tooltip>
            <Tooltip content="Pop bounce" animation="popBounce">
            <Button variant="dark">Pop Bounce</Button>
        </Tooltip>`
        ;

    const propsData = [
        {
            prop: "position",
            type: '"top" | "right" | "bottom" | "left"',
            default: '"top"',
            description: "Which side of the trigger the tooltip renders on",

        },
        {
            prop: "variant",
            type: '"default" | "primary" | "dark" | "light"',
            default: '"default"',

            description: "The visual style variant of the tooltip",
        },
        {
            prop: "size",
            type: '"sm" | "default" | "lg"',
            default: '"default"',
            // 
            description: "The size of the tooltip",
        },
        {
            prop: "animation",
            
            type: '"fadeIn" | "scaleIn" | "slideUp" |  "slideDown" | "popBounce" | "none"',
            default: '"fadeIn"',
            description: "Animation played on the tooltip bubble when it appears",
        },
        {
            prop: "hoverAnimation",
            type: '"jiggle" | "scale" | "bounce" | "shadowPulse" | "none"',
            default: '"none"',

            description: "Animation played on the trigger element while it's hovered",
        },
        {
            prop: "delay",
            type: "number",
            default: "200",
            description: "Delay in milliseconds before the tooltip appears on hover",
        },
    
    ];

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-semibold tracking-tight mb-2">Tooltip</h1>
                {/*  */}
                    <p className="text-sm opacity-60 leading-relaxed max-w-xl">
                        A small floating label that appears on hover or focus, used to add
                        context to an element without cluttering the interface.
                    </p>
            </div>

            <section className='flex flex-col gap-6'>
                <h1 className='text-lg font-semibold'>Usage</h1>

                <ComponentDemo code={positionsCode}>
                    <div className="flex gap-4 flex-wrap">
                        <Tooltip content="Top Tooltip" position="top">
                            <Button>Top</Button>
                        </Tooltip>
                        <Tooltip content="Left Tooltip" position="left">
                            <Button>Left</Button>
                            </Tooltip>
                            <Tooltip content="Bottom Tooltip" position="bottom">
                                <Button>Bottom</Button>
                            </Tooltip>
                        <Tooltip content="Right Tooltip" position="right">
                            <Button>Right</Button>

                        </Tooltip>
                    </div>

                    
                </ComponentDemo>

                <ComponentDemo code={variantsCode}>
                    <div className="flex gap-4 flex-wrap">
                        <Tooltip content="Default Varient of tooltip" variant="default" position="top">
                                <Button variant="primary">Default</Button>
                            </Tooltip>
                        <Tooltip content="Dark Varient of tooltip" variant="dark" position="top">
                            <Button variant="secondary">Dark</Button>
                        </Tooltip>

                        <Tooltip content="Primary Varient of tooltip" variant="primary" position="top">
                            <Button variant="outline">Primary</Button>
                        </Tooltip>

                        <Tooltip content="Light Varient of tooltip" variant="light" position="top">
                            <Button variant="ghost">Light</Button>
                        </Tooltip>
                    </div>
                </ComponentDemo>

                <ComponentDemo code={animationsCode}>

                    <div className="flex gap-4 flex-wrap">
                        <Tooltip content="Fade in" animation="fadeIn">
                            <Button variant="primary">Fade In</Button>
                        </Tooltip>
                        
                        <Tooltip content="Scale in" animation="scaleIn">
                            <Button variant="secondary">Scale In</Button>
                        </Tooltip>
                        <Tooltip content="Slide up" animation="slideUp">
                                <Button variant="outline">Slide Up</Button>
                            </Tooltip>
                        <Tooltip content="Slide down" animation="slideDown">
                            <Button variant="ghost">Slide Down</Button>
                        </Tooltip>
                        <Tooltip content="Pop bounce" animation="popBounce">
                            <Button variant="dark">Pop Bounce</Button>
                        </Tooltip>
                    </div>


                </ComponentDemo>
            </section>

            <section className="space-y-4 mt-10">

                <h2 className="text-2xl font-semibold">API   Reference</h2>

                <PropsTable data={propsData} />

            </section>
        </div>
    )
 }

export default TooltipPage