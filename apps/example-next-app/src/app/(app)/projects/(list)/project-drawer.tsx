'use client'

import type { ReactNode } from 'react'
import { useCallback, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  ProgressBar,
  RichTextContent,
  RichTextEditor,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Timeline,
  TimelineItem,
} from '@loica-ui/react'
import type { Project } from '@/lib/data'
import { formatDue } from '@/lib/format'
import { statusColor } from '@/lib/status'

function ProjectNotes({ id }: Readonly<{ id: string }>): ReactNode {
  const tDrawer = useTranslations('projects.drawer')
  const key = `loica-demo-notes-${id}`
  const load = useCallback((): string => {
    try {
      return localStorage.getItem(key) ?? ''
    } catch {
      return ''
    }
  }, [key])
  const [notes, setNotes] = useState(load)
  const save = (html: string): void => {
    setNotes(html)
    try {
      localStorage.setItem(key, html)
    } catch {
      return
    }
  }

  return (
    <div className="flex flex-col gap-3 py-4">
      <RichTextEditor aria-label={tDrawer('notesLabel')} defaultValue={notes} onValueChange={save} />
      <p className="m-0 text-sm text-muted">{tDrawer('notesPreview')}</p>
      <RichTextContent linkPolicy={{ schemes: ['https', 'mailto'], target: '_blank' }} value={notes} />
    </div>
  )
}

export function ProjectDrawer({
  onComplete,
  onOpenChange,
  onRemove,
  open,
  project,
}: Readonly<{
  onComplete: (project: Project) => void
  onOpenChange: (open: boolean) => void
  onRemove: (project: Project) => void
  open: boolean
  project: Project | null
}>): ReactNode {
  const t = useTranslations('projects')
  const tDrawer = useTranslations('projects.drawer')
  const tStatus = useTranslations('status')
  const tVisibility = useTranslations('visibility')
  const locale = useLocale()

  const activity = (current: Project): { text: string; when: string }[] => [
    { text: tDrawer('updatedPlan', { name: current.owner }), when: tDrawer('daysAgo', { count: 2 }) },
    {
      text: tDrawer('commented', { name: current.team[1] ?? current.owner }),
      when: tDrawer('daysAgo', { count: 4 }),
    },
    { text: tDrawer('created', { name: current.owner }), when: tDrawer('weeksAgo', { count: 3 }) },
  ]

  return (
    <Drawer onOpenChange={onOpenChange} open={open && project !== null}>
      <DrawerContent>
        {project ? (
          <>
            <DrawerHeader>{project.name}</DrawerHeader>
            <DrawerBody>
              <Tabs>
                <TabList>
                  <Tab label={tDrawer('overview')} />
                  <Tab label={tDrawer('activity')} />
                  <Tab label={tDrawer('notes')} />
                </TabList>
                <TabPanels>
                  <TabPanel>
                    <div className="flex flex-col gap-4 py-4">
                      <p>{project.description || t('noDescription')}</p>
                      <DescriptionList layout="inline">
                        <DescriptionTerm>{tDrawer('status')}</DescriptionTerm>
                        <DescriptionDetails>
                          <Badge colorScheme={statusColor[project.status]} dot variant="subtle">
                            {tStatus(project.status)}
                          </Badge>
                        </DescriptionDetails>
                        <DescriptionTerm>{tDrawer('due')}</DescriptionTerm>
                        <DescriptionDetails>{formatDue(project.due, locale)}</DescriptionDetails>
                        <DescriptionTerm>{tDrawer('owner')}</DescriptionTerm>
                        <DescriptionDetails className="flex items-center gap-2 text-sm text-(--loica-muted)">
                          <Avatar name={project.owner} size="sm" />
                          {project.owner}
                        </DescriptionDetails>
                        <DescriptionTerm>{tDrawer('team')}</DescriptionTerm>
                        <DescriptionDetails>
                          <AvatarGroup max={5} size="sm">
                            {project.team.map((member) => (
                              <Avatar key={member} name={member} />
                            ))}
                          </AvatarGroup>
                        </DescriptionDetails>
                        <DescriptionTerm>{tDrawer('visibility')}</DescriptionTerm>
                        <DescriptionDetails>
                          <Badge colorScheme="salmon" variant="subtle">
                            {tVisibility(project.visibility)}
                          </Badge>
                        </DescriptionDetails>
                      </DescriptionList>
                      <ProgressBar
                        aria-label={tDrawer('progress')}
                        colorScheme={statusColor[project.status]}
                        showValue
                        value={project.progress}
                      />
                    </div>
                  </TabPanel>
                  <TabPanel>
                    <Timeline aria-label={tDrawer('activity')} className="py-4">
                      {activity(project).map((event) => (
                        <TimelineItem key={event.text} time={event.when} title={event.text} />
                      ))}
                    </Timeline>
                  </TabPanel>
                  <TabPanel>
                    <ProjectNotes id={project.id} />
                  </TabPanel>
                </TabPanels>
              </Tabs>
            </DrawerBody>
            <DrawerFooter>
              <Button colorScheme="error" onClick={() => onRemove(project)} variant="ghost">
                {t('delete')}
              </Button>
              <DrawerClose>
                <Button
                  disabled={project.status === 'done'}
                  onClick={() => onComplete(project)}
                  variant="outline"
                >
                  {t('markAsDone')}
                </Button>
              </DrawerClose>
            </DrawerFooter>
          </>
        ) : null}
      </DrawerContent>
    </Drawer>
  )
}
