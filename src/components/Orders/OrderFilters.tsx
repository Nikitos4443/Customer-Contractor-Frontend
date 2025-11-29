import {
    Box,
    TextField,
    Select,
    MenuItem,
    InputLabel,
    FormControl,
    Button,
    CircularProgress,
    Grid,
} from '@mui/material';
import { useGetCategories } from '../../api/queries';
import type { SortBy, SortDirection } from "../../api/types.ts";
import { useEffect, useState } from "react";

type Props = {
    filters: any;
    onChange: (newFilters: any) => void;
    onReset: () => void;
};

const SORT_BY_OPTIONS: { value: SortBy, label: string }[] = [
    { value: 'created_at', label: 'Date' },
    { value: 'name', label: 'Name' },
    { value: 'price', label: 'Price' },
];

const SORT_DIRECTION_OPTIONS: { value: SortDirection, label: string }[] = [
    { value: 'desc', label: 'Descending' },
    { value: 'asc', label: 'Ascending' },
];

export function OrderFilters({ filters, onChange, onReset }: Props) {
    const { data: categories, isLoading: isCatsLoading } = useGetCategories();

    const [localFilters, setLocalFilters] = useState(filters);

    useEffect(() => {
        setLocalFilters(filters);
    }, [filters]);

    const handleApply = () => {
        onChange({ ...localFilters, page: 1 });
    };

    const updateLocalFilter = (key: string, value: any) => {
        setLocalFilters((prev: any) => ({
            ...prev,
            [key]: value
        }));
    };

    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, field: string) => {
        const val = e.target.value;
        if (val === '' || Number(val) >= 0) {
            updateLocalFilter(field, val === '' ? undefined : Number(val));
        }
    };

    return (
        <Box sx={{ mb: 3 }}>
            <Grid container spacing={2} alignItems="center">

                <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                        size="small"
                        label="Search"
                        fullWidth
                        value={localFilters.search || ''}
                        onChange={(e) => updateLocalFilter('search', e.target.value)}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <FormControl size="small" fullWidth>
                        <InputLabel id="category-label">Category</InputLabel>
                        <Select
                            labelId="category-label"
                            label="Category"
                            value={localFilters.category_id ?? ''}
                            onChange={(e) => {
                                const val = e.target.value;
                                updateLocalFilter('category_id', val === '' ? undefined : Number(val));
                            }}
                        >
                            <MenuItem value="">All</MenuItem>
                            {isCatsLoading ? (
                                <Box sx={{ display: 'flex', justifyContent: 'center', p: 1 }}>
                                    <CircularProgress size={20} />
                                </Box>
                            ) : (
                                categories?.map((cat: any) => (
                                    <MenuItem key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </MenuItem>
                                ))
                            )}
                        </Select>
                    </FormControl>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <TextField
                        size="small"
                        label="Min price"
                        type="number"
                        fullWidth
                        value={localFilters.minPrice ?? ''}
                        onChange={(e) => handlePriceChange(e, 'minPrice')}
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <TextField
                        size="small"
                        label="Max price"
                        type="number"
                        fullWidth
                        value={localFilters.maxPrice ?? ''}
                        onChange={(e) => handlePriceChange(e, 'maxPrice')}
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <FormControl size="small" fullWidth>
                        <InputLabel id="sort-by-label">Sort By</InputLabel>
                        <Select
                            labelId="sort-by-label"
                            value={localFilters.sortBy || 'created_at'}
                            label="Sort By"
                            onChange={(e) => updateLocalFilter('sortBy', e.target.value)}
                        >
                            {SORT_BY_OPTIONS.map((opt) => (
                                <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <FormControl size="small" fullWidth>
                        <InputLabel id="sort-dir-label">Direction</InputLabel>
                        <Select
                            labelId="sort-dir-label"
                            value={localFilters.sortDirection || 'desc'}
                            label="Direction"
                            onChange={(e) => updateLocalFilter('sortDirection', e.target.value)}
                        >
                            {SORT_DIRECTION_OPTIONS.map((opt) => (
                                <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <Button
                        variant="contained"
                        fullWidth
                        onClick={handleApply}
                        sx={{ height: '40px' }}
                    >
                        Apply
                    </Button>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <Button
                        variant="outlined"
                        fullWidth
                        color="secondary"
                        onClick={onReset}
                        sx={{ height: '40px' }}
                    >
                        Reset
                    </Button>
                </Grid>
            </Grid>
        </Box>
    );
}