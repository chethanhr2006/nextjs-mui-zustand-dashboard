"use client";

import SearchIcon from "@mui/icons-material/Search";
import {
  Alert,
  Box,
  CircularProgress,
  InputAdornment,
  Paper,
  Stack,
  TablePagination,
  TextField,
  Typography,
} from "@mui/material";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { UsersTable } from "@/components/UsersTable";
import { useUsersStore } from "@/store/users-store";

export default function UsersPage() {
  const { users, total, limit, skip, search, loading, error, fetchUsers, setSearch } = useUsersStore();
  const [query, setQuery] = useState(search);

  useEffect(() => {
    fetchUsers({ limit, skip: 0, search });
  }, [fetchUsers, limit, search]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearch(query);
      fetchUsers({ limit, skip: 0, search: query });
    }, 350);

    return () => window.clearTimeout(timer);
  }, [fetchUsers, limit, query, setSearch]);

  const page = useMemo(() => Math.floor(skip / limit), [limit, skip]);

  const handlePageChange = useCallback(
    (_event: unknown, nextPage: number) => {
      fetchUsers({ limit, skip: nextPage * limit, search: query });
    },
    [fetchUsers, limit, query],
  );

  const handleRowsPerPageChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const nextLimit = Number(event.target.value);
      fetchUsers({ limit: nextLimit, skip: 0, search: query });
    },
    [fetchUsers, query],
  );

  return (
    <>
      <PageHeader title="Users" subtitle="Search and inspect DummyJSON user records." />

      <Paper elevation={0} sx={{ p: 2, mb: 2, border: "1px solid", borderColor: "divider" }}>
        <TextField
          label="Search users"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          fullWidth
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
        />
      </Paper>

      {error ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : null}

      <Box sx={{ position: "relative" }}>
        {loading ? (
          <Stack sx={{ minHeight: 280, alignItems: "center", justifyContent: "center" }}>
            <CircularProgress />
          </Stack>
        ) : users.length > 0 ? (
          <UsersTable users={users} />
        ) : (
          <Paper elevation={0} sx={{ p: 4, border: "1px solid", borderColor: "divider", textAlign: "center" }}>
            <Typography sx={{ fontWeight: 800 }}>No users found</Typography>
            <Typography color="text.secondary">Try a different search term.</Typography>
          </Paper>
        )}
      </Box>

      <TablePagination
        component="div"
        count={total}
        page={page}
        onPageChange={handlePageChange}
        rowsPerPage={limit}
        onRowsPerPageChange={handleRowsPerPageChange}
        rowsPerPageOptions={[10, 20, 30]}
      />
    </>
  );
}
