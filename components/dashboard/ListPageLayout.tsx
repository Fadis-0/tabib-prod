
import React, { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from '../Card';
import { NewIcon as Icon } from '../NewIcon';

interface ListPageLayoutProps {
    title: string;
    subtitle: string;
    searchQuery?: string;
    onSearchQueryChange?: (query: string) => void;
    searchPlaceholder?: string;
    filters?: ReactNode;
    actions?: ReactNode;
    children: ReactNode;
    isLoading: boolean;
    hasData: boolean;
    skeleton: ReactNode;
}

export const ListPageLayout: React.FC<ListPageLayoutProps> = ({
    title,
    subtitle,
    searchQuery,
    onSearchQueryChange,
    searchPlaceholder,
    filters,
    actions,
    children,
    isLoading,
    hasData,
    skeleton,
}) => {
    const { t } = useTranslation();

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
            <p className="text-slate-400 mb-8">{subtitle}</p>

            <Card className="p-2 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex-grow flex items-center gap-4 w-full">
                    {onSearchQueryChange && (
                        <div className="relative flex-grow w-full sm:w-auto">
                            <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="text"
                                placeholder={searchPlaceholder}
                                value={searchQuery}
                                onChange={(e) => onSearchQueryChange(e.target.value)}
                                className="w-full bg-transparent pl-10 pr-4 py-2 text-white placeholder-slate-400 focus:outline-none"
                            />
                        </div>
                    )}
                    {filters && <div className="flex items-center gap-2">{filters}</div>}
                </div>
                {actions && <div className="flex-shrink-0">{actions}</div>}
            </Card>

            {isLoading ? (
                skeleton
            ) : hasData ? (
                <div className="space-y-4">{children}</div>
            ) : (
                <Card className="p-8 flex flex-col items-center justify-center text-center">
                    <Icon name="inbox" className="w-16 h-16 text-slate-500 mb-4" />
                    <h3 className="text-xl font-semibold text-white">{t('no_results_found')}</h3>
                    <p className="text-slate-400 mt-2">{t('try_adjusting_your_search_or_filters')}</p>
                </Card>
            )}
        </div>
    );
};
