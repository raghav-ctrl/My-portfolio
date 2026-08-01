import * as React from 'react';
import { SectionFlower } from './icons';
import { cn } from '@/lib/utils';

const SectionTitle = ({ icon, title, className, classNames }) => {
    const resolvedIcon = React.isValidElement(icon)
        ? React.cloneElement(icon, {
              className: cn(icon.props.className, classNames?.icon),
          })
        : (
              <SectionFlower
                  width={18}
                  className={cn('h-[18px] w-[18px]', classNames?.icon)}
              />
          );

    return (
        <div
            className={cn(
                'section-title-shell',
                className,
                classNames?.container,
            )}
        >
            <div className={cn('section-title-icon', classNames?.iconWrap)}>
                {resolvedIcon}
            </div>

            <div className="flex min-w-0 flex-1 items-center gap-4">
                <h2
                    className={cn(
                        'section-title-text',
                        classNames?.title,
                    )}
                >
                    {title}
                </h2>
                <span
                    className={cn(
                        'section-title-line',
                        classNames?.line,
                    )}
                ></span>
            </div>
        </div>
    );
};

export default SectionTitle;
