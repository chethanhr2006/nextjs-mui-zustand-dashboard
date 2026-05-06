"use client";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import {
  Alert,
  Avatar,
  Box,
  Button,
  CircularProgress,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo } from "react";
import { PageHeader } from "@/components/PageHeader";
import { useUsersStore } from "@/store/users-store";

function DetailItem({ label, value }: { label: string; value?: string | number }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
        {label}
      </Typography>
      <Typography sx={{ fontWeight: 800 }}>{value ?? "Not available"}</Typography>
    </Box>
  );
}

export default function UserDetailPage() {
  const params = useParams<{ id: string }>();
  const { selectedUser, detailLoading, error, fetchUserById } = useUsersStore();

  useEffect(() => {
    fetchUserById(params.id);
  }, [fetchUserById, params.id]);

  const fullName = useMemo(() => {
    if (!selectedUser) {
      return "";
    }
    return `${selectedUser.firstName} ${selectedUser.maidenName ? `${selectedUser.maidenName} ` : ""}${selectedUser.lastName}`;
  }, [selectedUser]);

  return (
    <>
      <PageHeader
        title="User Details"
        action={
          <Button component={Link} href="/dashboard/users" startIcon={<ArrowBackIcon />} variant="outlined">
            Back to Users
          </Button>
        }
      />

      {error ? <Alert severity="error">{error}</Alert> : null}

      {detailLoading || !selectedUser ? (
        <Stack sx={{ minHeight: 320, alignItems: "center", justifyContent: "center" }}>
          <CircularProgress />
        </Stack>
      ) : (
        <Stack spacing={3}>
          <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 3 }, border: "1px solid", borderColor: "divider" }}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={3} sx={{ alignItems: { xs: "flex-start", sm: "center" } }}>
              <Avatar src={selectedUser.image} alt={fullName} sx={{ width: 96, height: 96 }} />
              <Box sx={{ flex: 1 }}>
                <Typography variant="h4" sx={{ fontWeight: 900 }}>
                  {fullName}
                </Typography>
                <Typography color="text.secondary">@{selectedUser.username}</Typography>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mt: 2 }}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <EmailOutlinedIcon color="action" fontSize="small" />
                    <Typography>{selectedUser.email}</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <LocalPhoneOutlinedIcon color="action" fontSize="small" />
                    <Typography>{selectedUser.phone}</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <WorkOutlineOutlinedIcon color="action" fontSize="small" />
                    <Typography>{selectedUser.company?.title}</Typography>
                  </Stack>
                </Stack>
              </Box>
            </Stack>
          </Paper>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper elevation={0} sx={{ p: 3, border: "1px solid", borderColor: "divider", height: "100%" }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 900 }}>
                  Personal
                </Typography>
                <Stack spacing={2}>
                  <DetailItem label="Age" value={selectedUser.age} />
                  <DetailItem label="Gender" value={selectedUser.gender} />
                  <DetailItem label="Birth date" value={selectedUser.birthDate} />
                  <DetailItem label="Blood group" value={selectedUser.bloodGroup} />
                  <Divider />
                  <DetailItem label="Height" value={selectedUser.height ? `${selectedUser.height} cm` : undefined} />
                  <DetailItem label="Weight" value={selectedUser.weight ? `${selectedUser.weight} kg` : undefined} />
                  <DetailItem label="Eye color" value={selectedUser.eyeColor} />
                </Stack>
              </Paper>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper elevation={0} sx={{ p: 3, border: "1px solid", borderColor: "divider", height: "100%" }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 900 }}>
                  Work & Address
                </Typography>
                <Stack spacing={2}>
                  <DetailItem label="Company" value={selectedUser.company?.name} />
                  <DetailItem label="Department" value={selectedUser.company?.department} />
                  <DetailItem label="Role" value={selectedUser.role} />
                  <Divider />
                  <DetailItem label="Street" value={selectedUser.address?.address} />
                  <DetailItem
                    label="City"
                    value={[selectedUser.address?.city, selectedUser.address?.state].filter(Boolean).join(", ")}
                  />
                  <DetailItem label="Country" value={selectedUser.address?.country} />
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </Stack>
      )}
    </>
  );
}
