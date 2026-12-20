import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Radio } from '@/components/ui/Radio'
import { Select } from '@/components/ui/Select'
import { Switch } from '@/components/ui/Switch'
import { Tabs } from '@/components/ui/Tabs'
import { branding } from '@/config/branding'
import { useAuthStore } from '@/stores/authStore'
import { useDataStore } from '@/stores/dataStore'
import { useThemeStore } from '@/stores/themeStore'
import { toast } from '@/stores/toastStore'
import type { Role, ThemeMode } from '@/types'
import { uid } from '@/lib/format'

export function SettingsPage() {
  const [tab, setTab] = useState('profile')
  const user = useAuthStore((state) => state.user)
  const mode = useThemeStore((state) => state.mode)
  const setMode = useThemeStore((state) => state.setMode)
  const team = useDataStore((state) => state.team)
  const upsertTeamMember = useDataStore((state) => state.upsertTeamMember)
  const deleteTeamMember = useDataStore((state) => state.deleteTeamMember)
  const resetDemoData = useDataStore((state) => state.resetDemoData)
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [pushAlerts, setPushAlerts] = useState(false)
  const [twoFactor, setTwoFactor] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')

  return (
    <div>
      <PageHeader title="Settings" description="Profile, security, appearance, billing, and team preferences." />
      <Tabs
        tabs={[
          { id: 'profile', label: 'Profile' },
          { id: 'account', label: 'Account' },
          { id: 'security', label: 'Security' },
          { id: 'notifications', label: 'Notifications' },
          { id: 'appearance', label: 'Appearance' },
          { id: 'billing', label: 'Billing' },
          { id: 'team', label: 'Team members' },
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab === 'profile' ? (
        <Card className="mt-4">
          <CardHeader title="Profile" description="These details stay in the local demo session." />
          <CardBody className="max-w-lg space-y-3">
            <div className="flex items-center gap-3">
              <Avatar name={name || 'User'} size="lg" />
              <p className="text-sm text-muted">{user?.role}</p>
            </div>
            <Input label="Full name" value={name} onChange={(event) => setName(event.target.value)} />
            <Input label="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
            <Button onClick={() => toast('Profile saved locally')}>Save profile</Button>
          </CardBody>
        </Card>
      ) : null}

      {tab === 'account' ? (
        <Card className="mt-4">
          <CardHeader title="Account" />
          <CardBody className="max-w-lg space-y-3">
            <Input label="Workspace name" defaultValue={branding.productName} />
            <Input label="Support email" defaultValue={branding.supportEmail} />
            <Button
              variant="outline"
              onClick={() => {
                resetDemoData()
                toast('Demo data restored')
              }}
            >
              Reset demo data
            </Button>
          </CardBody>
        </Card>
      ) : null}

      {tab === 'security' ? (
        <Card className="mt-4">
          <CardHeader title="Security" description="Demo controls only. No real authentication provider is connected." />
          <CardBody className="max-w-lg space-y-4">
            <Input label="Current password" type="password" />
            <Input label="New password" type="password" />
            <Switch checked={twoFactor} onCheckedChange={setTwoFactor} label="Enable two-factor authentication" />
            <Button onClick={() => toast('Security preferences saved')}>Update security</Button>
          </CardBody>
        </Card>
      ) : null}

      {tab === 'notifications' ? (
        <Card className="mt-4">
          <CardHeader title="Notifications" />
          <CardBody className="space-y-4">
            <Switch checked={emailAlerts} onCheckedChange={setEmailAlerts} label="Email alerts" />
            <Switch checked={pushAlerts} onCheckedChange={setPushAlerts} label="Push notifications" />
            <Button onClick={() => toast('Notification preferences saved')}>Save preferences</Button>
          </CardBody>
        </Card>
      ) : null}

      {tab === 'appearance' ? (
        <Card className="mt-4">
          <CardHeader title="Appearance" />
          <CardBody className="space-y-3">
            {(['light', 'dark', 'system'] as ThemeMode[]).map((value) => (
              <Radio
                key={value}
                name="theme"
                label={value[0]?.toUpperCase() + value.slice(1)}
                checked={mode === value}
                onChange={() => setMode(value)}
              />
            ))}
          </CardBody>
        </Card>
      ) : null}

      {tab === 'billing' ? (
        <Card className="mt-4">
          <CardHeader title="Billing" description="Placeholder billing UI. No payment processor is connected." />
          <CardBody className="space-y-3 text-sm">
            <p>Current plan: <span className="font-medium">Workspace Pro</span></p>
            <p className="text-muted">Renews on January 12, 2027. This is sample billing data.</p>
            <Button variant="outline" onClick={() => toast('Billing portal is a frontend placeholder', 'info')}>
              Manage billing
            </Button>
          </CardBody>
        </Card>
      ) : null}

      {tab === 'team' ? (
        <Card className="mt-4">
          <CardHeader title="Team members" />
          <CardBody className="space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input label="Invite email" value={inviteEmail} onChange={(event) => setInviteEmail(event.target.value)} />
              <div className="flex items-end">
                <Button
                  onClick={() => {
                    if (!inviteEmail.includes('@')) {
                      toast('Enter a valid email', 'error')
                      return
                    }
                    upsertTeamMember({
                      id: uid('tm'),
                      name: inviteEmail.split('@')[0] ?? 'Member',
                      email: inviteEmail,
                      role: 'viewer' as Role,
                      status: 'pending',
                    })
                    setInviteEmail('')
                    toast('Invitation added to local team list')
                  }}
                >
                  Invite
                </Button>
              </div>
            </div>
            <div className="divide-y divide-border">
              {team.map((member) => (
                <div key={member.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={member.name} size="sm" />
                    <div>
                      <p className="text-sm font-medium">{member.name}</p>
                      <p className="text-xs text-muted">{member.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select
                      aria-label={`Role for ${member.name}`}
                      value={member.role}
                      onChange={(event) => upsertTeamMember({ ...member, role: event.target.value as Role })}
                      options={[
                        { label: 'Admin', value: 'admin' },
                        { label: 'Manager', value: 'manager' },
                        { label: 'Editor', value: 'editor' },
                        { label: 'Viewer', value: 'viewer' },
                      ]}
                    />
                    <Button variant="ghost" size="sm" onClick={() => { deleteTeamMember(member.id); toast('Member removed') }}>
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      ) : null}
    </div>
  )
}
